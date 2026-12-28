import React, { useCallback, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { andromedaInit } from '@uiw/codemirror-theme-andromeda';
import { githubLightInit } from '@uiw/codemirror-theme-github';
import { Check, Clipboard } from 'lucide-react';
import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { Box, Button, ButtonIcon, Div } from 'kalki-ui';
import { toast } from 'kalki-ui-toast';
import { useTheme } from '@/components/context/ThemeContext';
import { cn } from '@/lib/utils';

interface SyntaxHighlighterProps {
  code: string;
  language?: string;
  lineNumbers?: boolean;
  title?: string;
  showCopyButton?: boolean;
  className?: string;
}

export const SyntaxHighlighter: React.FC<SyntaxHighlighterProps> = ({
  code,
  language = 'jsx',
  lineNumbers = false,
  showCopyButton = true,
  className,
  ...rest
}) => {
  const { theme } = useTheme();
  const [isCopied, setIsCopied] = useState(false);

  const languageMap = {
    typescript: [javascript({ typescript: true })],
    ts: [javascript({ typescript: true })],
    jsx: [javascript({ jsx: true })],
    tsx: [javascript({ jsx: true })],
    html: [html()],
    css: [css()],
    javascript: [javascript()],
    js: [javascript()],
  };

  const getLanguageExtension = () => {
    return languageMap[language as keyof typeof languageMap] || [javascript()];
  };

  const editorTheme = useMemo(() => {
    const shared = {
      background: 'transparent',
      fontSize: '13px',
      fontFamily: 'IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace',
      gutterBackground: 'transparent',
      gutterForeground: theme === 'dark' ? '#94a3b8' : '#64748b',
      lineHighlight: 'transparent',
    };

    if (theme === 'dark') {
      return andromedaInit({
        settings: {
          ...shared,
          selection: 'rgba(66, 153, 225, 0.3)',
          caret: '#e2e8f0',
        },
      });
    }

    return githubLightInit({
      settings: {
        ...shared,
        selection: 'rgba(37, 99, 235, 0.2)',
        caret: '#0f172a',
      },
    });
  }, [theme]);

  const handleCopy = useCallback(async () => {
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code.trim());
      setIsCopied(true);
      toast.success('Copied to clipboard');
      window.setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast.error('Could not copy code');
      setIsCopied(false);
    }
  }, [code]);

  return (
    <Div
      borderStyle="solid"
      className={cn(
        'group relative overflow-hidden rounded-xl border-border/70 bg-[hsl(var(--code-surface))]',
        className
      )}
    >
      <Box className="relative">
        {showCopyButton && (
          <Box className="absolute right-3 top-3 z-10">
            <Button
              onClick={handleCopy}
              variant="outline"
              size="xs"
              className="opacity-100 sm:invisible sm:group-hover:visible"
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
          </Box>
        )}

        <CodeMirror
          value={code}
          height="auto"
          editable={false}
          theme={editorTheme}
          extensions={getLanguageExtension()}
          basicSetup={{
            lineNumbers,
            foldGutter: false,
            highlightActiveLineGutter: false,
            highlightActiveLine: false,
            tabSize: 2,
          }}
          className={cn('p-2 font-mono text-sm font-medium leading-6', showCopyButton && 'pt-10 sm:pt-2 sm:pr-12')}
          {...rest}
        />
      </Box>
    </Div>
  );
};
