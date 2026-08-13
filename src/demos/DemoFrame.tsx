import type { ReactNode } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Button } from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter';

interface DemoFrameProps {
  children?: ReactNode;
  code?: string;
}

const DemoFallback = () => (
  <div className="space-y-2 text-sm text-muted-foreground">
    <p>This demo could not run in the current browser.</p>
    <Button size="sm" variant="outline" onClick={() => window.location.reload()}>
      Reload
    </Button>
  </div>
);

const FrameLabel = ({ children }: { children: ReactNode }) => (
  <div className="border-b border-border/70 bg-muted/30 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
    {children}
  </div>
);

const DemoFrame = ({ children, code }: DemoFrameProps) => {
  if (!children && !code) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-border/80">
      {children ? (
        <>
          <FrameLabel>Preview</FrameLabel>
          <div className="bg-muted/10 p-4 sm:p-5">
            <ErrorBoundary fallback={<DemoFallback />}>{children}</ErrorBoundary>
          </div>
        </>
      ) : null}
      {code ? (
        <SyntaxHighlighter
          code={code}
          language="tsx"
          className="rounded-none border-0 border-t border-border/70"
        />
      ) : null}
    </div>
  );
};

export default DemoFrame;
