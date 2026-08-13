import type { HookData } from '@/types/HookData';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HookNavigationFooterProps {
  prevHook: HookData | null;
  nextHook: HookData | null;
}

const HookNavigationFooter = ({ prevHook, nextHook }: HookNavigationFooterProps) => {
  return (
    <div className="mt-12 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
      {prevHook ? (
        <Link
          to={`/hooks/${prevHook.path}`}
          className="group flex items-center gap-3 rounded-xl border border-border/70 bg-card p-4 transition-colors hover:border-primary/30 hover:bg-muted/30"
        >
          <ArrowLeft className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">Previous</p>
            <p className="font-medium text-foreground">{prevHook.name}</p>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {nextHook ? (
        <Link
          to={`/hooks/${nextHook.path}`}
          className="group flex items-center justify-end gap-3 rounded-xl border border-border/70 bg-card p-4 text-right transition-colors hover:border-primary/30 hover:bg-muted/30"
        >
          <div>
            <p className="text-xs text-muted-foreground">Next</p>
            <p className="font-medium text-foreground">{nextHook.name}</p>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
};

export default HookNavigationFooter;
