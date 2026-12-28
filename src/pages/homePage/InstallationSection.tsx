import {
  Badge,
  Button,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
  Stack,
  Stepper,
  Tab,
  Tabs,
  Text,
} from 'kalki-ui';
import { useToggle } from 'kalki-ui-hooks';
import CodeSnippet from '@/components/CodeSnippet';
import { PACKAGE_NAME } from '@/lib/site';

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

const LiveTogglePreview = () => {
  const { value, toggle } = useToggle(false);

  return (
    <Stack direction="row" alignItems="center" spacing={12} className="mt-4">
      <Button size="sm" variant="outline" onClick={toggle}>
        {value ? 'On' : 'Off'}
      </Button>
      <Text variant="secondary" size="xs">
        Try it — powered by useToggle
      </Text>
    </Stack>
  );
};

const InstallationSection = () => {
  return (
    <section id="quick-start" className="container scroll-mt-14 py-20 sm:py-24">
      <SectionHeader
        variant="transparent"
        size="lg"
        align="left"
        className="mb-10 max-w-2xl px-0 py-0 sm:mb-12 sm:px-0 sm:py-0"
      >
        <Badge variant="primary" size="sm" pill className="mb-1 text-[11px] uppercase tracking-[0.16em]">
          Quick start
        </Badge>
        <SectionHeaderTitle className="text-3xl font-bold tracking-tight sm:text-4xl">
          Three steps to your first hook
        </SectionHeaderTitle>
        <SectionHeaderSubTitle className="max-w-xl text-base sm:text-[1.05rem]">
          Install the package, import a hook, and call it from any component.
        </SectionHeaderSubTitle>
      </SectionHeader>

      <Stepper className="mx-auto max-w-3xl border-0 bg-transparent p-0 shadow-none sm:p-0">
        <Stepper.Step step="1" title="Install the package" status="current">
          <Stepper.Description className="mb-3">
            Add kalki-ui-hooks to any React 17+ project with your package manager.
          </Stepper.Description>
          <Tabs size="sm" aria-label="Package manager">
            {installTabs.map((tab) => (
              <Tab key={tab.value} label={tab.label} value={tab.value} className="p-0 sm:p-0">
                <CodeSnippet code={tab.code} className="rounded-none border-0" />
              </Tab>
            ))}
          </Tabs>
        </Stepper.Step>

        <Stepper.Step step="2" title="Import a hook" status="upcoming">
          <Stepper.Description className="mb-3">
            Named exports, fully typed — no extra setup or provider required.
          </Stepper.Description>
          <CodeSnippet code={importSnippet} />
        </Stepper.Step>

        <Stepper.Step step="3" title="Use it in a component" status="upcoming">
          <Stepper.Description className="mb-3">
            Call it like any other React hook and start building.
          </Stepper.Description>
          <CodeSnippet code={usageSnippet} />
          <LiveTogglePreview />
        </Stepper.Step>
      </Stepper>
    </section>
  );
};

export default InstallationSection;
