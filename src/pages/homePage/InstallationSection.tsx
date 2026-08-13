import { Button, Tab, Tabs } from 'kalki-ui';
import { useToggle } from 'kalki-ui-hooks';
import SectionHeader from '@/components/ui/SectionHeader';
import CodeSnippet from '@/components/CodeSnippet';
import { PACKAGE_NAME } from '@/lib/site';
import { cn } from '@/lib/utils';

const installTabs = [
  { label: 'npm', value: 'npm', code: `npm install ${PACKAGE_NAME}` },
  { label: 'yarn', value: 'yarn', code: `yarn add ${PACKAGE_NAME}` },
  { label: 'pnpm', value: 'pnpm', code: `pnpm add ${PACKAGE_NAME}` },
];

const importSnippet = `import { useToggle } from "${PACKAGE_NAME}";`;

const usageSnippet = `import { useToggle } from "${PACKAGE_NAME}";

function Example() {
  const { value, toggle } = useToggle(false);

  return (
    <button onClick={toggle}>
      {value ? "On" : "Off"}
    </button>
  );
}`;

const steps = [
  {
    n: '1',
    title: 'Install the package',
    description: 'Add kalki-ui-hooks to any React 17+ project with your package manager.',
  },
  {
    n: '2',
    title: 'Import a hook',
    description: 'Named exports, fully typed — no extra setup or provider required.',
  },
  {
    n: '3',
    title: 'Use it in a component',
    description: 'Call it like any other React hook and start building.',
  },
];

const LiveTogglePreview = () => {
  const { value, toggle } = useToggle(false);

  return (
    <div className="mt-4 flex items-center gap-3">
      <Button size="sm" variant="outline" onClick={toggle}>
        {value ? 'On' : 'Off'}
      </Button>
      <p className="text-xs text-muted-foreground">Try it — powered by useToggle</p>
    </div>
  );
};

const InstallationSection = () => {
  return (
    <section id="quick-start" className="container scroll-mt-14 py-20 sm:py-24">
      <SectionHeader
        eyebrow="Quick start"
        title="Three steps to your first hook"
        description="Install the package, import a hook, and call it from any component."
      />

      <div className="mx-auto max-w-3xl">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <div key={step.n} className="relative flex items-start gap-5 sm:gap-8">
              <div className="flex w-8 shrink-0 flex-col items-center self-stretch">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-sm font-bold text-foreground">
                  {step.n}
                </div>
                <div className={cn('mt-2 w-px flex-1 bg-border', isLast && 'hidden')} aria-hidden />
              </div>

              <div className={cn('min-w-0 flex-1', isLast ? 'pb-0' : 'pb-10 sm:pb-12')}>
                <h3 className="text-base font-semibold tracking-tight text-foreground">{step.title}</h3>
                <p className="mb-4 mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>

                {index === 0 && (
                  <Tabs variant="secondary" size="sm">
                    {installTabs.map((tab) => (
                      <Tab key={tab.value} label={tab.label} value={tab.value}>
                        <CodeSnippet code={tab.code} />
                      </Tab>
                    ))}
                  </Tabs>
                )}

                {index === 1 && <CodeSnippet code={importSnippet} />}

                {index === 2 && (
                  <>
                    <CodeSnippet code={usageSnippet} />
                    <LiveTogglePreview />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default InstallationSection;
