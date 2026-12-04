import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  /** called when an error is caught */
  onError?: (error: Error) => void;
}

interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo): void {
    this.props.onError?.(error);
  }

  render(): ReactNode {
    if (this.state.failed) {
      return (
        this.props.fallback ?? (
          <div className="container" style={{ padding: '96px 16px', textAlign: 'center' }}>
            <h1>Something went wrong</h1>
            <p>Please refresh the page or contact us directly.</p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
