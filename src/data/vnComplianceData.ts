export type RiskTier = 'low' | 'limited' | 'high' | 'prohibited';

export interface RiskCriterion {
  id: string;
  tier: 'prohibited' | 'high' | 'limited';
  label: string;
  legalRef: string;
  explanation: string;
}

export interface VnComplianceControl {
  id: string;
  code: string;
  pillar: 'Luật AI 134/2025' | 'Nghị định 142/2026' | 'Luật BVDLCN 91/2025' | 'Nghị định 356 & 330/2026';
  legalRef: string;
  title: string;
  requirement: string;
  owaspCodes: string[];
  linkedOwaspIds: string[];
  priority: 'Bắt buộc' | 'Cao' | 'Trung bình';
  evidenceHint: string;
}

export interface LegalReference {
  code: string;
  name: string;
  effective: string;
  summary: string;
}

export const VN_LEGAL_REFERENCES: LegalReference[] = [
  {
    code: 'Luật 134/2025/QH15',
    name: 'Luật Trí tuệ nhân tạo',
    effective: '01/03/2026',
    summary:
      'Khung pháp lý chuyên biệt về phân loại hệ thống AI theo mức rủi ro, lấy con người làm trung tâm, minh bạch thuật toán và cấm hành vi AI gây hại.'
  },
  {
    code: 'NĐ 142/2026/NĐ-CP',
    name: 'Hướng dẫn thi hành Luật AI',
    effective: '01/05/2026',
    summary:
      'Cụ thể hóa quy trình phân loại rủi ro, đánh giá sự phù hợp trước triển khai, lưu vết vận hành và gắn nhãn nội dung do AI tạo sinh.'
  },
  {
    code: 'Luật 91/2025/QH15',
    name: 'Luật Bảo vệ dữ liệu cá nhân',
    effective: '01/01/2026',
    summary:
      'Quy định cơ sở đồng ý chủ động (im lặng không phải là đồng ý), quyền rút lại đồng ý, bảo vệ dữ liệu nhạy cảm và trách nhiệm giải trình.'
  },
  {
    code: 'NĐ 356/2025 & 330/2026',
    name: 'Quy định chi tiết & chế tài xử phạt BVDLCN',
    effective: '01/01/2026 · 08/2026',
    summary:
      'Thời hạn phản hồi yêu cầu chủ thể dữ liệu (2 ngày làm việc), hồ sơ DPIA/TIA nộp A05 trong 60 ngày và mức phạt nặng tới 5% doanh thu năm với vi phạm nghiêm trọng chuyển dữ liệu xuyên biên giới.'
  }
];

export const RISK_CRITERIA: RiskCriterion[] = [
  {
    id: 'rc_proh_manipulate',
    tier: 'prohibited',
    label: 'Thao túng nhận thức ngầm gây tổn hại hoặc khai thác nhóm dễ bị tổn thương',
    legalRef: 'Luật AI 134/2025/QH15',
    explanation: 'Hệ thống AI thao túng hành vi vượt quá khả năng nhận thức tự nguyện hoặc nhắm vào trẻ em/người yếu thế thuộc diện bị cấm.'
  },
  {
    id: 'rc_proh_social_score',
    tier: 'prohibited',
    label: 'Chấm điểm xã hội tổng thể hoặc suy đoán xâm phạm nhân quyền nghiêm trọng',
    legalRef: 'Luật AI 134/2025/QH15',
    explanation: 'Phân loại, chấm điểm công dân ngoài mục đích hợp pháp chuyên ngành bị nghiêm cấm triển khai.'
  },
  {
    id: 'rc_high_credit_hr',
    tier: 'high',
    label: 'Tự động ra quyết định tín dụng, bảo hiểm, tuyển dụng hoặc đánh giá nhân sự',
    legalRef: 'Luật AI 134/2025 · NĐ 142/2026',
    explanation: 'Tác động trực tiếp đến cơ hội việc làm, tài chính và quyền lợi thiết yếu của cá nhân — xếp nhóm rủi ro cao.'
  },
  {
    id: 'rc_high_health_edu',
    tier: 'high',
    label: 'Hỗ trợ chẩn đoán y tế, chấm điểm giáo dục hoặc xét duyệt trợ cấp công',
    legalRef: 'Luật AI 134/2025 · NĐ 142/2026',
    explanation: 'Sai sót của mô hình có thể gây thiệt hại trực tiếp đến sức khỏe, quyền lợi giáo dục hoặc an sinh.'
  },
  {
    id: 'rc_high_biometric',
    tier: 'high',
    label: 'Xử lý sinh trắc học, dữ liệu sức khỏe, tài khoản ngân hàng hoặc hành vi theo dõi',
    legalRef: 'Luật BVDLCN 91/2025 · NĐ 356/2025',
    explanation: 'Thuộc nhóm dữ liệu cá nhân nhạy cảm, đòi hỏi đánh giá tác động (DPIA) và biện pháp kỹ thuật tăng cường.'
  },
  {
    id: 'rc_high_autonomous',
    tier: 'high',
    label: 'Tác nhân AI tự gọi công cụ ghi/xóa dữ liệu, gửi giao dịch hoặc điều khiển hạ tầng',
    legalRef: 'NĐ 142/2026 · OWASP ASI02/05',
    explanation: 'Rủi ro tác động không thể đảo ngược đòi hỏi cổng xác nhận con người (HITL) và cô lập thực thi.'
  },
  {
    id: 'rc_lim_chatbot',
    tier: 'limited',
    label: 'Chatbot / trợ lý hội thoại tương tác trực tiếp với khách hàng bên ngoài',
    legalRef: 'Luật AI 134/2025 · NĐ 142/2026',
    explanation: 'Bắt buộc thông báo minh bạch cho người dùng biết đang tương tác với hệ thống AI.'
  },
  {
    id: 'rc_lim_synthetic',
    tier: 'limited',
    label: 'Tạo sinh văn bản, hình ảnh, âm thanh hoặc video công bố ra công chúng',
    legalRef: 'NĐ 142/2026/NĐ-CP',
    explanation: 'Cần cơ chế gắn nhãn/đánh dấu rõ nguồn gốc nội dung do AI tạo sinh.'
  }
];

export const VN_RISK_TIER_META: Record<
  RiskTier,
  {
    label: string;
    shortLabel: string;
    colorClass: string;
    bgClass: string;
    borderClass: string;
    summary: string;
    obligations: string[];
  }
> = {
  prohibited: {
    label: 'Rủi ro không chấp nhận (Cấm triển khai)',
    shortLabel: 'Bị cấm',
    colorClass: 'text-[#9a3412]',
    bgClass: 'bg-[#faf6f3]',
    borderClass: 'border-[#c86a4a]',
    summary: 'Phát hiện dấu hiệu thuộc nhóm bị nghiêm cấm. Cần dừng triển khai và tham vấn pháp chế ngay.',
    obligations: [
      'Dừng đưa hệ thống vào vận hành chính thức.',
      'Loại bỏ tính năng thao túng/chấm điểm trái phép.',
      'Đánh giá lại kiến trúc và mục đích sử dụng hợp pháp.'
    ]
  },
  high: {
    label: 'Rủi ro cao (High-Risk AI)',
    shortLabel: 'Rủi ro cao',
    colorClass: 'text-[#9a3412]',
    bgClass: 'bg-[#faf6f3]',
    borderClass: 'border-[#e7cfc4]',
    summary: 'Chịu nghĩa vụ nghiêm ngặt nhất theo Luật AI 134/2025 & NĐ 142/2026 trước khi vận hành chính thức.',
    obligations: [
      'Lập hồ sơ đánh giá sự phù hợp & quản trị rủi ro định kỳ.',
      'Bắt buộc có con người giám sát và quyền quyết định cuối (HITL).',
      'Lưu nhật ký kiểm toán đầy đủ, kiểm thử kháng tấn công và sai lệch.',
      'Hoàn thiện DPIA/TIA nộp A05 trong 60 ngày nếu xử lý dữ liệu cá nhân/chuyển ra nước ngoài.'
    ]
  },
  limited: {
    label: 'Rủi ro giới hạn (Nghĩa vụ minh bạch)',
    shortLabel: 'Rủi ro giới hạn',
    colorClass: 'text-[#1e3a8a]',
    bgClass: 'bg-[#f4f6fb]',
    borderClass: 'border-[#c9d4ea]',
    summary: 'Được phép triển khai nhưng phải tuân thủ minh bạch với người dùng và gắn nhãn nội dung AI.',
    obligations: [
      'Thông báo rõ khi người dùng đang giao tiếp với AI.',
      'Gắn nhãn nội dung tổng hợp (ảnh, âm thanh, video, văn bản công khai).',
      'Áp dụng cơ chế che PII và bảo vệ dữ liệu đầu vào/đầu ra.'
    ]
  },
  low: {
    label: 'Rủi ro tối thiểu (Tự nguyện nâng chuẩn)',
    shortLabel: 'Rủi ro thấp',
    colorClass: 'text-emerald-800',
    bgClass: 'bg-emerald-50/70',
    borderClass: 'border-emerald-200',
    summary: 'Không phát hiện tiêu chí rủi ro cao hoặc bị cấm. Vẫn cần tuân thủ bảo mật cơ bản và quy tắc dữ liệu cá nhân.',
    obligations: [
      'Duy trì rào chắn OWASP LLM/Agentic cơ bản và kiểm soát bí mật.',
      'Cập nhật phân loại rủi ro mỗi khi thay đổi tính năng hoặc nguồn dữ liệu.',
      'Đảm bảo cơ chế đồng ý hợp lệ nếu có phát sinh dữ liệu cá nhân.'
    ]
  }
};

export function computeRiskTier(selectedIds: string[]): RiskTier {
  const idSet = new Set(selectedIds);
  if (RISK_CRITERIA.some((c) => c.tier === 'prohibited' && idSet.has(c.id))) {
    return 'prohibited';
  }
  if (RISK_CRITERIA.some((c) => c.tier === 'high' && idSet.has(c.id))) {
    return 'high';
  }
  if (RISK_CRITERIA.some((c) => c.tier === 'limited' && idSet.has(c.id))) {
    return 'limited';
  }
  return 'low';
}

export const VN_COMPLIANCE_CONTROLS: VnComplianceControl[] = [
  {
    id: 'vn1',
    code: 'VN-AI-01',
    pillar: 'Luật AI 134/2025',
    legalRef: 'Luật AI 134/2025/QH15',
    title: 'Lập hồ sơ phân loại mức rủi ro & mục đích sử dụng hệ thống AI',
    requirement: 'Ghi rõ phạm vi ứng dụng, nhóm người dùng bị tác động và cập nhật lại khi đổi model/chức năng.',
    owaspCodes: ['Audit'],
    linkedOwaspIds: ['sc12'],
    priority: 'Bắt buộc',
    evidenceHint: 'Biên bản phân loại rủi ro có chữ ký chủ sản phẩm.'
  },
  {
    id: 'vn2',
    code: 'VN-AI-02',
    pillar: 'Luật AI 134/2025',
    legalRef: 'Luật AI 134/2025/QH15',
    title: 'Bảo đảm cơ chế con người giám sát & ra quyết định cuối (HITL)',
    requirement: 'Quyết định ảnh hưởng quyền lợi hợp pháp hoặc hành động không đảo ngược phải có người duyệt.',
    owaspCodes: ['HITL', 'ASI02'],
    linkedOwaspIds: ['sc11', 'sc4'],
    priority: 'Bắt buộc',
    evidenceHint: 'Quy trình phê duyệt & nút dừng khẩn cấp (kill-switch).'
  },
  {
    id: 'vn3',
    code: 'VN-AI-03',
    pillar: 'Luật AI 134/2025',
    legalRef: 'Luật AI 134/2025/QH15',
    title: 'Minh bạch với người dùng & kênh tiếp nhận khiếu nại / giải thích',
    requirement: 'Thông báo rõ hệ thống dùng AI và cung cấp cách thức để người bị ảnh hưởng yêu cầu rà soát lại.',
    owaspCodes: ['Audit'],
    linkedOwaspIds: ['sc12'],
    priority: 'Bắt buộc',
    evidenceHint: 'Ảnh chụp giao diện thông báo AI & quy trình phản hồi.'
  },
  {
    id: 'vn4',
    code: 'VN-AI-04',
    pillar: 'Nghị định 142/2026',
    legalRef: 'NĐ 142/2026/NĐ-CP',
    title: 'Gắn nhãn / đánh dấu rõ nội dung do AI tạo sinh (synthetic media)',
    requirement: 'Hình ảnh, âm thanh, video hoặc văn bản tự động công bố rộng rãi phải nhận diện được nguồn gốc AI.',
    owaspCodes: ['ASI06'],
    linkedOwaspIds: ['sc3'],
    priority: 'Cao',
    evidenceHint: 'Mẫu watermark/metadata provenance hoặc nhãn hiển thị.'
  },
  {
    id: 'vn5',
    code: 'VN-AI-05',
    pillar: 'Nghị định 142/2026',
    legalRef: 'NĐ 142/2026/NĐ-CP',
    title: 'Kiểm thử an ninh, độ ổn định và kháng tấn công trước khi phát hành',
    requirement: 'Chạy bộ kiểm thử tách luồng prompt, kiểm soát công cụ và hồi quy suy luận trước khi lên production.',
    owaspCodes: ['LLM01', 'ASI04', 'ASI05', 'Goodhart'],
    linkedOwaspIds: ['sc1', 'sc6', 'sc7', 'sc10'],
    priority: 'Bắt buộc',
    evidenceHint: 'Báo cáo kết quả bộ test v0.2, quét manifest và biên bản khắc phục.'
  },
  {
    id: 'vn6',
    code: 'VN-AI-06',
    pillar: 'Nghị định 142/2026',
    legalRef: 'NĐ 142/2026/NĐ-CP',
    title: 'Lưu vết nhật ký vận hành & cơ chế ngắt mạch khi lỗi dây chuyền',
    requirement: 'Ghi nhận chuỗi gọi công cụ, đầu vào/ra đã ẩn bí mật, giới hạn bước và timeout.',
    owaspCodes: ['ASI08', 'Audit'],
    linkedOwaspIds: ['sc9', 'sc12'],
    priority: 'Cao',
    evidenceHint: 'Cấu hình circuit breaker, log retention và kịch bản rollback.'
  },
  {
    id: 'vn7',
    code: 'VN-PDP-01',
    pillar: 'Luật BVDLCN 91/2025',
    legalRef: 'Luật 91/2025/QH15',
    title: 'Cơ chế đồng ý chủ động (không mặc định tích sẵn, không coi im lặng là đồng ý)',
    requirement: 'Tách riêng đồng ý xử lý dữ liệu bởi AI/tự động và cho phép rút lại đồng ý dễ dàng.',
    owaspCodes: ['LLM02 / PII'],
    linkedOwaspIds: ['sc2'],
    priority: 'Bắt buộc',
    evidenceHint: 'Luồng consent UI và bản ghi thời điểm đồng ý.'
  },
  {
    id: 'vn8',
    code: 'VN-PDP-02',
    pillar: 'Luật BVDLCN 91/2025',
    legalRef: 'Luật 91/2025/QH15',
    title: 'Tối thiểu hóa & ẩn danh hóa dữ liệu cá nhân / nhạy cảm trước khi gọi AI',
    requirement: 'Tự động che email, SĐT, CCCD, tài khoản ngân hàng, sinh trắc học trước khi gửi qua API/RAG.',
    owaspCodes: ['LLM02 / PII', 'ASI02'],
    linkedOwaspIds: ['sc2', 'sc8'],
    priority: 'Bắt buộc',
    evidenceHint: 'Bằng chứng bộ lọc redact tự động & danh sách trắng egress.'
  },
  {
    id: 'vn9',
    code: 'VN-PDP-03',
    pillar: 'Nghị định 356 & 330/2026',
    legalRef: 'NĐ 356/2025/NĐ-CP',
    title: 'Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) nộp A05',
    requirement: 'Lập và lưu sẵn/nộp hồ sơ DPIA trong 60 ngày kể từ ngày bắt đầu xử lý dữ liệu cá nhân.',
    owaspCodes: ['Audit'],
    linkedOwaspIds: ['sc12'],
    priority: 'Bắt buộc',
    evidenceHint: 'Số tiếp nhận hoặc bản DPIA hoàn chỉnh có phê duyệt DPO.'
  },
  {
    id: 'vn10',
    code: 'VN-PDP-04',
    pillar: 'Nghị định 356 & 330/2026',
    legalRef: 'NĐ 356/2025 · NĐ 330/2026',
    title: 'Hồ sơ đánh giá chuyển dữ liệu xuyên biên giới (TIA) & hợp đồng DPA nhà cung cấp',
    requirement: 'Bắt buộc nếu gọi API mô hình nước ngoài chứa DLCN Việt Nam; rà soát cam kết không huấn luyện lại.',
    owaspCodes: ['ASI03', 'ASI04'],
    linkedOwaspIds: ['sc5', 'sc6'],
    priority: 'Bắt buộc',
    evidenceHint: 'Bản TIA nộp A05 và phụ lục DPA với vendor LLM/cloud.'
  },
  {
    id: 'vn11',
    code: 'VN-PDP-05',
    pillar: 'Nghị định 356 & 330/2026',
    legalRef: 'NĐ 356/2025/NĐ-CP',
    title: 'Quy trình đáp ứng yêu cầu chủ thể dữ liệu (truy cập/xóa/phản đối trong 2 ngày làm việc)',
    requirement: 'Bảo đảm có thể xóa dữ liệu cá nhân khỏi lịch sử hội thoại, log và kho vector RAG khi được yêu cầu.',
    owaspCodes: ['ASI06'],
    linkedOwaspIds: ['sc3'],
    priority: 'Cao',
    evidenceHint: 'SOP xử lý DSR & thử nghiệm xóa khỏi chỉ mục RAG.'
  },
  {
    id: 'vn12',
    code: 'VN-PDP-06',
    pillar: 'Nghị định 356 & 330/2026',
    legalRef: 'Luật 91/2025 · NĐ 333/2026',
    title: 'Chỉ định nhân sự/bộ phận phụ trách bảo vệ dữ liệu (DPO) & kiểm tra nội địa hóa',
    requirement: 'Phân công rõ đầu mối phản ứng sự cố, đánh giá yêu cầu lưu trữ dữ liệu trong nước nếu thuộc diện áp dụng.',
    owaspCodes: ['ASI03', 'Audit'],
    linkedOwaspIds: ['sc5', 'sc12'],
    priority: 'Cao',
    evidenceHint: 'Quyết định bổ nhiệm DPO & sơ đồ vị trí lưu trữ máy chủ.'
  }
];

export const OWASP_CONTROL_SHORT: Record<string, { code: string; layer: string; title: string }> = {
  sc1: { code: 'LLM01', layer: 'Lớp dữ liệu', title: 'Tách biệt chỉ thị hệ thống và dữ liệu ngoài' },
  sc2: { code: 'LLM02 / PII', layer: 'Lớp dữ liệu', title: 'Che khóa bí mật và PII trước khi gọi mô hình' },
  sc3: { code: 'ASI06', layer: 'Lớp dữ liệu', title: 'Gắn provenance cho bộ nhớ dài hạn / RAG' },
  sc4: { code: 'ASI02', layer: 'Lớp công cụ', title: 'Nguyên tắc quyền tối thiểu cho từng công cụ' },
  sc5: { code: 'ASI03', layer: 'Lớp công cụ', title: 'Token ngắn hạn tách riêng mỗi phiên tác nhân' },
  sc6: { code: 'ASI04', layer: 'Lớp công cụ', title: 'Khóa phiên bản & rà soát plugin / MCP server' },
  sc7: { code: 'ASI05', layer: 'Lớp thực thi', title: 'Cô lập mã do AI sinh trong micro-VM' },
  sc8: { code: 'ASI02', layer: 'Lớp thực thi', title: 'Allowlist egress mạng và lệnh được phép' },
  sc9: { code: 'ASI08', layer: 'Lớp thực thi', title: 'Giới hạn bước, timeout & circuit breaker' },
  sc10: { code: 'Goodhart', layer: 'Lớp kiểm chứng', title: 'Khóa quyền ghi trên bộ test ẩn' },
  sc11: { code: 'HITL', layer: 'Lớp kiểm chứng', title: 'Cổng phê duyệt của con người' },
  sc12: { code: 'Audit', layer: 'Lớp kiểm chứng', title: 'Ghi nhật ký kiểm toán đầy đủ chuỗi gọi' }
};
