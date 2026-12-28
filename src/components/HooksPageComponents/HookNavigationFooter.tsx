import type { HookData } from '@/types/HookData';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Box, Link, Text } from 'kalki-ui';

interface HookNavigationFooterProps {
  prevHook: HookData | null;
  nextHook: HookData | null;
}

const HookNavigationFooter = ({ prevHook, nextHook }: HookNavigationFooterProps) => {
  return (
    <Box className="mt-12 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
      {prevHook ? (
        <Link
          to={`/hooks/${prevHook.path}`}
          className="group flex items-center gap-3 rounded-xl border border-border/70 bg-card p-4 text-foreground transition-colors hover:border-primary/30 hover:bg-muted/30 hover:no-underline"
        >
          <ArrowLeft className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
          <Box>
            <Text variant="secondary" size="xs">
              Previous
            </Text>
            <Text size="sm" strong className="text-foreground">
              {prevHook.name}
            </Text>
          </Box>
        </Link>
      ) : (
        <Box />
      )}

      {nextHook ? (
        <Link
          to={`/hooks/${nextHook.path}`}
          className="group flex items-center justify-end gap-3 rounded-xl border border-border/70 bg-card p-4 text-right text-foreground transition-colors hover:border-primary/30 hover:bg-muted/30 hover:no-underline"
        >
          <Box>
            <Text variant="secondary" size="xs">
              Next
            </Text>
            <Text size="sm" strong className="text-foreground">
              {nextHook.name}
            </Text>
          </Box>
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <Box />
      )}
    </Box>
  );
};

export default HookNavigationFooter;
