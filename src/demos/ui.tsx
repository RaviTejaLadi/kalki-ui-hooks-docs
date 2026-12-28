import type { ReactNode, RefCallback } from 'react';
import { Box, Stack, Text } from 'kalki-ui';

export const demoInputClassName =
  'h-9 w-full max-w-xs rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring';

export const demoTextareaClassName =
  'min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring';

export function DemoRow({ children }: { children: ReactNode }) {
  return (
    <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
      {children}
    </Stack>
  );
}

export function DemoStack({ children }: { children: ReactNode }) {
  return <Box className="space-y-3">{children}</Box>;
}

export function DemoValue({ label, value }: { label: string; value: ReactNode }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="between"
      spacing={16}
      className="rounded-md border border-border/70 bg-background px-3 py-2 text-sm"
    >
      <Text variant="secondary" size="sm">
        {label}
      </Text>
      <Text size="sm" strong className="font-mono text-foreground">
        {value}
      </Text>
    </Stack>
  );
}

export function DemoHint({ children }: { children: ReactNode }) {
  return (
    <Text variant="secondary" size="xs">
      {children}
    </Text>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function bindRef<T>(ref: (node: T | null) => void): RefCallback<T> {
  return ref as unknown as RefCallback<T>;
}
