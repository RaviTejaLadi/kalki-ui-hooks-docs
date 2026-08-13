import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Code, Zap } from 'lucide-react';
import { Button, Card, CardContent, CardHeader, CardTitle } from 'kalki-ui';
import { getHookByPath, hooksData } from '../data/hooksData';
import { SyntaxHighlighter } from '../components/SyntaxHighLighter';
import HookNavigationFooter from '@/components/HooksPageComponents/HookNavigationFooter';
import BreadcrumbNavigation from '@/components/HooksPageComponents/BreadcrumbNavigation';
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
  const relatedHooks = hooksData
    .filter((item) => item.category === hook.category && item.path !== hook.path)
    .slice(0, 3);

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <BreadcrumbNavigation name={hook.name} />
        <HeaderSection name={hook.name} category={hook.category} description={hook.description} tags={hook.tags} />

        {hook.features && hook.features.length > 0 && (
          <div className="mb-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {hook.features.map((feature) => (
              <div key={feature} className="docs-card rounded-xl p-4">
                <p className="text-sm text-muted-foreground">{feature}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {hook.installation && (
              <section className="docs-card rounded-xl p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Code className="h-4 w-4 text-primary" />
                  <h2 className="text-xl font-semibold tracking-tight">Installation</h2>
                </div>
                <SyntaxHighlighter code={hook.installation} />
              </section>
            )}

            <section className="docs-card rounded-xl p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <h2 className="text-xl font-semibold tracking-tight">Basic usage</h2>
              </div>
              {hook.usage && <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{hook.usage}</p>}
              {hook.code && <SyntaxHighlighter code={hook.code} />}
            </section>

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
          </div>

          <div className="space-y-6">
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

            {relatedHooks.length > 0 && (
              <Card className="border-border/80 shadow-none">
                <CardHeader>
                  <CardTitle className="text-base">Related hooks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {relatedHooks.map((relatedHook) => (
                    <Link
                      key={relatedHook.path}
                      to={`/hooks/${relatedHook.path}`}
                      className="block rounded-lg p-3 transition-colors hover:bg-muted"
                    >
                      <p className="font-medium text-foreground">{relatedHook.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{relatedHook.description}</p>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <HookNavigationFooter prevHook={prevHook} nextHook={nextHook} />
      </div>
    </div>
  );
};

export default HookDetail;
