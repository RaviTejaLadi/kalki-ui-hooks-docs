import { useCallback, useState } from 'react';
import { Check, Clipboard } from 'lucide-react';
import { Button, ButtonIcon, Div } from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import { cn } from '@/lib/utils';

type CodeSnippetProps = {
  code: string;
  className?: string;
};

const CodeSnippet = ({ code, className }: CodeSnippetProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const snippet = code.trim();

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setIsCopied(true);
      toast.success('Copied to clipboard');
      window.setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast.error('Could not copy code');
    }
  }, [snippet]);

  return (
    <Div
      borderStyle="solid"
      className={cn(
        'group relative overflow-hidden rounded-xl border-border/70 bg-[hsl(var(--code-surface))]',
        className
      )}
    >
      <Button
        onClick={handleCopy}
        variant="outline"
        size="xs"
        className="absolute right-3 top-3 z-10"
        title={isCopied ? 'Copied!' : 'Copy code'}
        aria-label={isCopied ? 'Copied!' : 'Copy code'}
      >
        <ButtonIcon>
          {isCopied ? (
            <Check className="size-3 text-[var(--icon-color)]" />
          ) : (
            <Clipboard className="size-3 text-[var(--icon-color)]" />
          )}
        </ButtonIcon>
      </Button>
      <pre className="overflow-x-auto p-4 pr-14 font-mono text-[13px] leading-6 text-foreground">
        <code className="whitespace-pre">{snippet}</code>
      </pre>
    </Div>
  );
};

export default CodeSnippet;
