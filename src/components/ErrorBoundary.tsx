import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#121215] p-7 space-y-4">
            <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
              Unexpected Error
            </p>
            <h1 className="text-xl font-medium">
              Unable to load this page
            </h1>
            <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
