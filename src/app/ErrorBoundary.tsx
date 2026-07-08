import { Component, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Unhandled render error:", error);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="grid h-dvh place-items-center bg-[#f5f7fa] px-6 text-[#171b25]">
        <div className="w-full max-w-md border border-[#dbe3ef] bg-white p-6 text-center shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
          <h1 className="text-2xl font-black">Something went wrong</h1>
          <p className="mt-3 text-sm font-semibold leading-6 text-[#687282]">
            An unexpected error interrupted the app. Your generated course lives
            in memory, so reloading returns you to the topic screen.
          </p>
          <button
            className="mt-6 min-h-12 w-full bg-[#48adef] px-5 text-base font-black text-white shadow-[0_4px_0_#2286c5] transition hover:bg-[#3aa4e7]"
            onClick={() => window.location.reload()}
            type="button"
          >
            Reload app
          </button>
        </div>
      </main>
    );
  }
}
