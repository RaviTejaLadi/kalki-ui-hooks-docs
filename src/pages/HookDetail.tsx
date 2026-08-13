import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Sparkles, Zap } from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle } from 'kalki-ui';
import { getHookByPath, hooksData } from '../data/hooksData';
import { SyntaxHighlighter } from '../components/SyntaxHighLighter';
import HookNavigationFooter from '@/components/HooksPageComponents/HookNavigationFooter';
import HeaderSection from '@/components/HooksPageComponents/HeaderSection';
import APIReference from '@/components/HooksPageComponents/APIReference';

const HookDetail: React.FC = () => {
  const { hookPath } = useParams<{ hookPath: string }>();
  const navigate = useNavigate();
  const hook = getHookByPath(hookPath || '');

  if (!hook) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Hook not found</h1>
          <p className="text-muted-foreground">The hook you are looking for does not exist.</p>
          <Button onClick={() => navigate('/hooks')}>Back to hooks</Button>
        </div>
      </div>
    );
  }

  const currentIndex = hooksData.findIndex((item) => item.path === hook.path);
  const prevHook = currentIndex > 0 ? hooksData[currentIndex - 1] : null;
  const nextHook = currentIndex < hooksData.length - 1 ? hooksData[currentIndex + 1] : null;

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <HeaderSection name={hook.name} category={hook.category} description={hook.description} />

        <div className="space-y-6">
          <section className="docs-card rounded-xl p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <h2 className="text-xl font-semibold tracking-tight">Basic usage</h2>
            </div>
            {hook.usage && <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{hook.usage}</p>}
            {hook.code && <SyntaxHighlighter code={hook.code} />}
          </section>

          {hook.features && hook.features.length > 0 && (
            <section className="docs-card rounded-xl p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <h2 className="text-xl font-semibold tracking-tight">Features</h2>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {hook.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hook.examples && hook.examples.length > 0 && (
            <section className="docs-card rounded-xl p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <h2 className="text-xl font-semibold tracking-tight">Examples</h2>
              </div>
              <div className="space-y-6">
                {hook.examples.map((example) => (
                  <div key={example.title} className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{example.title}</h3>
                      <p className="text-sm text-muted-foreground">{example.description}</p>
                    </div>
                    <SyntaxHighlighter code={example.code} />
                  </div>
                ))}
              </div>
            </section>
          )}

          <APIReference api={hook.api} />

          {hook.dependencies && hook.dependencies.length > 0 && (
            <Card className="border-border/80 shadow-none">
              <CardHeader>
                <CardTitle className="text-base">Dependencies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {hook.dependencies.map((dep) => (
                  <div key={dep} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <code className="font-mono text-sm">{dep}</code>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        <HookNavigationFooter prevHook={prevHook} nextHook={nextHook} />
      </div>
    </div>
  );
};

export default HookDetail;
