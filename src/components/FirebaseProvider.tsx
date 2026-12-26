import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { BLUEPRINT_LIMITS, clampStr } from '../data/auditProjectTypes';
import {
  OperationType,
  auth,
  db,
  formatFriendlyFirebaseError,
  googleProvider,
  handleFirestoreError,
  testConnection
} from '../lib/firebase';

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  organization: string;
}

interface FirebaseAuthContextValue {
  user: User | null;
  profile: UserProfileData | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutAccount: () => Promise<void>;
  updateOrganization: (organization: string) => Promise<void>;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

async function ensureUserProfile(user: User): Promise<UserProfileData | null> {
  if (!user.emailVerified) return null;
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const nextProfile: UserProfileData = {
        uid: user.uid,
        displayName: clampStr(user.displayName ?? '', BLUEPRINT_LIMITS.displayName),
        email: clampStr(user.email ?? '', BLUEPRINT_LIMITS.email),
        organization: ''
      };
      await setDoc(ref, {
        ...nextProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return nextProfile;
    }
    const data = snap.data();
    return {
      uid: user.uid,
      displayName: String(data.displayName ?? user.displayName ?? ''),
      email: String(data.email ?? user.email ?? ''),
      organization: String(data.organization ?? '')
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          const loaded = await ensureUserProfile(nextUser);
          setProfile(loaded);
        } catch (err) {
          setAuthError(formatFriendlyFirebaseError(err));
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(formatFriendlyFirebaseError(err));
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOutAccount = useCallback(async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signOut(auth);
      setProfile(null);
    } catch (err) {
      setAuthError(formatFriendlyFirebaseError(err));
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const updateOrganization = useCallback(
    async (organization: string) => {
      if (!user || !profile) return;
      const cleanOrg = clampStr(organization.trim(), BLUEPRINT_LIMITS.organization);
      if (cleanOrg === profile.organization) return;
      const path = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          organization: cleanOrg,
          updatedAt: serverTimestamp()
        });
        setProfile((prev) => (prev ? { ...prev, organization: cleanOrg } : prev));
      } catch (err) {
        setAuthError(formatFriendlyFirebaseError(err));
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [user, profile]
  );

  return (
    <FirebaseAuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        authBusy,
        authError,
        clearAuthError: () => setAuthError(''),
        signInWithGoogle,
        signOutAccount,
        updateOrganization
      }}
    >
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth(): FirebaseAuthContextValue {
  const ctx = useContext(FirebaseAuthContext);
  if (!ctx) {
    throw new Error('useFirebaseAuth must be used inside FirebaseProvider');
  }
  return ctx;
}
