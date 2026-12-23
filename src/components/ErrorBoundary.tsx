import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Unexpected error',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF6F0] dark:bg-[#1E1916] text-[#342519] dark:text-[#E8DFD5] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl bg-[#EDE4D7] dark:bg-[#27201C] p-8 shadow-warm-md border border-[#DDD1C0] dark:border-[#3D322B] flex flex-col gap-4 text-center">
            <h1 className="font-display text-xl font-bold text-[#4A3525] dark:text-[#F3ECE3]">
              حدث خطأ غير متوقع
            </h1>
            <p className="text-sm text-[#5C4033] dark:text-[#C9BBB0] leading-relaxed">
              يرجى إعادة تحميل الصفحة للمحاولة مجدداً.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#4A3525] text-[#FAF6F0] text-sm font-medium cursor-pointer"
            >
              إعادة التحميل
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
