import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Package, Zap } from 'lucide-react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Code,
  Heading,
  Link,
  Paragraph,
  Stack,
  UnOrderedList,
  UnOrderedListItem,
} from 'kalki-ui';
import { getHookByPath, hooksData } from '../data/hooksData';
import { hookDemos } from '@/demos';
import { demoSource } from '@/demos/source';
import DemoFrame from '@/demos/DemoFrame';
import CodeSnippet from '@/components/CodeSnippet';
import { SyntaxHighlighter } from '../components/SyntaxHighLighter';
import HookNavigationFooter from '@/components/HooksPageComponents/HookNavigationFooter';
import HeaderSection from '@/components/HooksPageComponents/HeaderSection';
import APIReference from '@/components/HooksPageComponents/APIReference';
import SectionTitle from '@/components/HooksPageComponents/SectionTitle';
import { PACKAGE_NAME } from '@/lib/site';

const HookDetail: React.FC = () => {
  const { hookPath } = useParams<{ hookPath: string }>();
  const navigate = useNavigate();
  const hook = getHookByPath(hookPath || '');

  if (!hook) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" className="min-h-[60vh] px-4">
        <Stack direction="column" alignItems="center" spacing={16} className="text-center">
          <Heading as="h1" className="text-2xl font-bold tracking-tight sm:text-2xl md:text-2xl">
            Hook not found
          </Heading>
          <Paragraph size="sm">The hook you are looking for does not exist.</Paragraph>
          <Button onClick={() => navigate('/hooks')}>Back to hooks</Button>
        </Stack>
      </Box>
    );
  }

  const currentIndex = hooksData.findIndex((item) => item.path === hook.path);
  const prevHook = currentIndex > 0 ? hooksData[currentIndex - 1] : null;
  const nextHook = currentIndex < hooksData.length - 1 ? hooksData[currentIndex + 1] : null;
  const Demo = hookDemos[hook.path];
  const demoCode = demoSource[hook.path] ?? hook.code;
  const hasExamples = Boolean(hook.examples && hook.examples.length > 0);
  const hasDependencies = Boolean(hook.dependencies && hook.dependencies.length > 0);

  return (
    <Box className="px-4 sm:px-6 lg:px-8">
      <Box className="mx-auto max-w-6xl">
        <HeaderSection
          name={hook.name}
          category={hook.category}
          description={hook.description}
          features={hook.features}
        />

        <Box className="mb-6 space-y-4">
          <CodeSnippet code={`import { ${hook.name} } from '${PACKAGE_NAME}';`} />
          <Stack
            direction="row"
            flexWrap="wrap"
            alignItems="center"
            spacing={8}
            role="navigation"
            aria-label="On this page"
          >
            <Link
              to="#usage"
              variant="subtle"
              size="sm"
              className="rounded-full border border-border/70 bg-card px-3 py-1 hover:border-primary/40 hover:text-foreground hover:no-underline"
            >
              Usage
            </Link>
            {hasExamples ? (
              <Link
                to="#examples"
                variant="subtle"
                size="sm"
                className="rounded-full border border-border/70 bg-card px-3 py-1 hover:border-primary/40 hover:text-foreground hover:no-underline"
              >
                Examples
              </Link>
            ) : null}
            {hook.api ? (
              <Link
                to="#api-reference"
                variant="subtle"
                size="sm"
                className="rounded-full border border-border/70 bg-card px-3 py-1 hover:border-primary/40 hover:text-foreground hover:no-underline"
              >
                API Reference
              </Link>
            ) : null}
            {hasDependencies ? (
              <Link
                to="#dependencies"
                variant="subtle"
                size="sm"
                className="rounded-full border border-border/70 bg-card px-3 py-1 hover:border-primary/40 hover:text-foreground hover:no-underline"
              >
                Dependencies
              </Link>
            ) : null}
          </Stack>
        </Box>

        <Box className="space-y-6">
          <Card id="usage" className="scroll-mt-24 border-border/70 shadow-sm md:scroll-mt-20">
            <CardContent className="space-y-5 p-5 sm:p-6">
              <SectionTitle icon={BookOpen}>Usage</SectionTitle>
              {hook.usage ? (
                <Paragraph size="sm" className="max-w-3xl leading-relaxed">
                  {hook.usage}
                </Paragraph>
              ) : null}
              <DemoFrame key={hook.path} code={demoCode}>
                {Demo ? <Demo /> : null}
              </DemoFrame>
            </CardContent>
          </Card>

          {hasExamples && (
            <Card id="examples" className="scroll-mt-24 border-border/70 shadow-sm md:scroll-mt-20">
              <CardContent className="space-y-5 p-5 sm:p-6">
                <SectionTitle icon={Zap}>Examples</SectionTitle>
                <Box className="space-y-8">
                  {hook.examples!.map((example) => (
                    <Box key={example.title} className="space-y-3">
                      <Box>
                        <Heading as="h3" className="text-base font-semibold tracking-tight sm:text-base md:text-base">
                          {example.title}
                        </Heading>
                        <Paragraph size="sm">{example.description}</Paragraph>
                      </Box>
                      <SyntaxHighlighter code={example.code} language="tsx" />
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          )}

          <Box id="api-reference" className="scroll-mt-24 md:scroll-mt-20">
            <APIReference api={hook.api} />
          </Box>

          {hasDependencies && (
            <Card id="dependencies" className="scroll-mt-24 border-border/70 shadow-sm md:scroll-mt-20">
              <CardContent className="space-y-5 p-5 sm:p-6">
                <SectionTitle icon={Package}>Dependencies</SectionTitle>
                <UnOrderedList type="disc" className="space-y-2 pl-5">
                  {hook.dependencies!.map((dep) => (
                    <UnOrderedListItem key={dep} className="marker:text-primary">
                      <Code variant="primary" size="md">
                        {dep}
                      </Code>
                    </UnOrderedListItem>
                  ))}
                </UnOrderedList>
              </CardContent>
            </Card>
          )}
        </Box>

        <HookNavigationFooter prevHook={prevHook} nextHook={nextHook} />
      </Box>
    </Box>
  );
};

export default HookDetail;
