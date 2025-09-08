import React from "react";

type ErrorBoundaryState = { hasError: boolean; message?: string };

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(err: any): ErrorBoundaryState {
    return { hasError: true, message: (err && (err.message || String(err))) || "Unknown error" };
  }

  componentDidCatch(error: any, info: any) {
    // eslint-disable-next-line no-console
    console.error("App error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-3xl px-4 py-10 text-sm">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60">
            <h2 className="text-lg font-semibold">Something went wrong.</h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">{this.state.message}</p>
            <button
              className="mt-4 rounded-xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]"
              onClick={() => window.location.reload()}
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children as React.ReactNode;
  }
}

