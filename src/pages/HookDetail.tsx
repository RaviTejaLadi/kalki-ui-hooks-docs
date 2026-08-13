import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Package, Zap } from 'lucide-react';
import { Button } from 'kalki-ui';
import { getHookByPath, hooksData } from '../data/hooksData';
import { hookDemos } from '@/demos';
import { demoSource } from '@/demos/source';
import DemoFrame from '@/demos/DemoFrame';
import { SyntaxHighlighter } from '../components/SyntaxHighLighter';
import HookNavigationFooter from '@/components/HooksPageComponents/HookNavigationFooter';
import HeaderSection from '@/components/HooksPageComponents/HeaderSection';
import APIReference from '@/components/HooksPageComponents/APIReference';
import SectionTitle from '@/components/HooksPageComponents/SectionTitle';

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
  const Demo = hookDemos[hook.path];
  const demoCode = demoSource[hook.path] ?? hook.code;

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <HeaderSection
          name={hook.name}
          category={hook.category}
          description={hook.description}
          features={hook.features}
        />

        <div className="space-y-6">
          <section className="docs-card space-y-5 rounded-xl p-5 sm:p-6">
            <SectionTitle icon={BookOpen}>Usage</SectionTitle>
            {hook.usage ? (
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{hook.usage}</p>
            ) : null}
            <DemoFrame key={hook.path} code={demoCode}>
              {Demo ? <Demo /> : null}
            </DemoFrame>
          </section>

          {hook.examples && hook.examples.length > 0 && (
            <section className="docs-card space-y-5 rounded-xl p-5 sm:p-6">
              <SectionTitle icon={Zap}>Examples</SectionTitle>
              <div className="space-y-8">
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
            <section className="docs-card space-y-5 rounded-xl p-5 sm:p-6">
              <SectionTitle icon={Package}>Dependencies</SectionTitle>
              <div className="space-y-2">
                {hook.dependencies.map((dep) => (
                  <div key={dep} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <code className="font-mono text-sm">{dep}</code>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <HookNavigationFooter prevHook={prevHook} nextHook={nextHook} />
      </div>
    </div>
  );
};

export default HookDetail;
