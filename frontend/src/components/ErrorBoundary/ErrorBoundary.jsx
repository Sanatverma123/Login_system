import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("CRM rendering error:", error, info);
    this.props.onError?.(error, info);
  }

  componentDidUpdate(previousProps) {
    if (this.state.hasError && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return typeof this.props.fallback === "function"
          ? this.props.fallback({ error: this.state.error, reset: () => this.setState({ hasError: false, error: null }) })
          : this.props.fallback;
      }

      return (
        <main className="flex min-h-screen items-center justify-center bg-[var(--app-bg)] px-5 py-10 text-[var(--app-heading)]">
          <section className="global-card w-full max-w-xl p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-red-50 text-red-600">
              <AlertTriangle size={28} />
            </div>
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="mt-2 text-sm text-[var(--app-muted)]">
              This section could not be displayed. Your saved CRM data has not been cleared.
            </p>
            {import.meta.env.DEV && this.state.error?.message ? (
              <pre className="mt-4 max-h-32 overflow-auto whitespace-pre-wrap bg-[var(--app-surface-soft)] p-3 text-left text-xs">
                {this.state.error.message}
              </pre>
            ) : null}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="global-btn inline-flex items-center gap-2"
              >
                <RefreshCw size={16} /> Try again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="border border-[var(--app-border)] px-4 py-2 text-sm font-semibold"
              >
                Reload CRM
              </button>
            </div>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
