import { Component, Suspense, useState, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { useI18n } from '@/shared/hooks/useI18n';
import { LazyAttemptContext } from '@/shared/utils/lazyAttemptContext';

interface SectionErrorFallbackProps {
  onRetry: () => void;
}

function SectionErrorFallback({ onRetry }: SectionErrorFallbackProps) {
  const { t } = useI18n();
  return (
    <div
      role="alert"
      className="border-line bg-surface/90 mx-auto my-8 flex max-w-xl flex-col items-center gap-4 rounded-2xl border px-6 py-8 text-center"
    >
      <p className="text-fg text-sm font-medium sm:text-base">{t.pages.sectionError}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="sm" variant="secondary" onClick={onRetry}>
          {t.pages.retry}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => window.location.reload()}>
          {t.pages.reload}
        </Button>
      </div>
    </div>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
  onRetry: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SectionErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error is handled by the localized section fallback UI.
  }

  private handleReset = () => {
    this.setState({ hasError: false });
    this.props.onRetry();
  };

  render() {
    if (this.state.hasError) {
      return <SectionErrorFallback onRetry={this.handleReset} />;
    }
    return this.props.children;
  }
}

export interface LazyBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

export function LazyBoundary({ fallback, children }: LazyBoundaryProps) {
  const [attempt, setAttempt] = useState(0);

  return (
    <LazyAttemptContext.Provider value={attempt}>
      <SectionErrorBoundary key={attempt} onRetry={() => setAttempt((prev) => prev + 1)}>
        <Suspense fallback={fallback}>{children}</Suspense>
      </SectionErrorBoundary>
    </LazyAttemptContext.Provider>
  );
}
