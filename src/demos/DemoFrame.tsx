import type { ReactNode } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Box, Button, Div, Paragraph, Text } from 'kalki-ui';
import { SyntaxHighlighter } from '@/components/SyntaxHighLighter';

interface DemoFrameProps {
  children?: ReactNode;
  code?: string;
}

const DemoFallback = () => (
  <Box className="space-y-2 text-sm text-muted-foreground">
    <Paragraph size="sm">This demo could not run in the current browser.</Paragraph>
    <Button size="sm" variant="outline" onClick={() => window.location.reload()}>
      Reload
    </Button>
  </Box>
);

const FrameLabel = ({ children }: { children: ReactNode }) => (
  <Box className="border-b border-border/70 bg-muted/30 px-4 py-2">
    <Text variant="secondary" size="xs" strong className="text-[11px] uppercase tracking-[0.14em]">
      {children}
    </Text>
  </Box>
);

const DemoFrame = ({ children, code }: DemoFrameProps) => {
  if (!children && !code) return null;

  return (
    <Div borderStyle="solid" className="overflow-hidden rounded-xl border-border/80 bg-card">
      {children ? (
        <>
          <FrameLabel>Preview</FrameLabel>
          <Box className="bg-muted/10 p-4 sm:p-5">
            <ErrorBoundary fallback={<DemoFallback />}>{children}</ErrorBoundary>
          </Box>
        </>
      ) : null}
      {code ? (
        <SyntaxHighlighter
          code={code}
          language="tsx"
          className="rounded-none border-0 border-t border-border/70"
        />
      ) : null}
    </Div>
  );
};

export default DemoFrame;
