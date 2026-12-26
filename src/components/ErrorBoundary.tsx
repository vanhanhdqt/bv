import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let message = 'Đã xảy ra sự cố không mong muốn khi hiển thị giao diện.';
    if (error.message.includes('Quota exceeded')) {
      message = 'Cơ sở dữ liệu đã đạt hạn mức miễn phí hôm nay. Dữ liệu cục bộ vẫn dùng bình thường.';
    } else if (error.message.includes('PERMISSION_DENIED') || error.message.includes('insufficient permissions')) {
      message = 'Không đủ quyền truy cập dữ liệu đám mây. Vui lòng đăng nhập lại bằng tài khoản Google đã xác minh.';
    }
    return { hasError: true, message };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center p-6 text-stone-900">
          <div className="max-w-lg w-full bg-white border border-stone-200 p-8 space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#9a3412]">
              Thông báo hệ thống
            </p>
            <h1 className="font-serif text-2xl font-semibold text-stone-900">
              Không thể hoàn tất thao tác
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1e3a8a] hover:bg-[#172554] cursor-pointer"
            >
              Tải lại giao diện
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
