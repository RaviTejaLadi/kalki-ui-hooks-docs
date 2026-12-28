import { ArrowRight } from 'lucide-react';
import {
  Badge,
  Box,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Link,
  LinkButton,
  LinkIcon,
  LinkText,
  Paragraph,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
} from 'kalki-ui';
import { getHookByPath, hooksData } from '@/data/hooksData';
import { getCategoryBadgeVariant } from '@/lib/site';

const featuredPaths = [
  'use-toggle',
  'use-local-storage',
  'use-debounce',
  'use-media-query',
  'use-click-outside',
  'use-fetch',
];

const HooksSection = () => {
  const featuredHooks = featuredPaths
    .map((path) => getHookByPath(path))
    .filter((hook): hook is NonNullable<typeof hook> => Boolean(hook));

  return (
    <section id="hooks" className="container py-16 sm:py-20">
      <Box className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader variant="transparent" size="lg" align="left" className="max-w-2xl px-0 py-0 sm:px-0 sm:py-0">
          <Badge variant="primary" size="sm" pill className="mb-1 text-[11px] uppercase tracking-[0.16em]">
            Hooks
          </Badge>
          <SectionHeaderTitle className="text-3xl font-bold tracking-tight sm:text-4xl">
            Start with these
          </SectionHeaderTitle>
          <SectionHeaderSubTitle className="max-w-xl text-base sm:text-[1.05rem]">
            A few of the most used hooks. Open any card for docs, examples, and the API.
          </SectionHeaderSubTitle>
        </SectionHeader>
        <LinkButton to="/hooks" variant="outline" size="sm" className="shrink-0 font-semibold">
          <LinkText>Browse all {hooksData.length} hooks</LinkText>
          <LinkIcon>
            <ArrowRight className="ml-2 size-4" />
          </LinkIcon>
        </LinkButton>
      </Box>

      <Box className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredHooks.map((hook) => (
          <Link key={hook.path} to={`/hooks/${hook.path}`} className="group block h-full hover:no-underline">
            <Card className="h-full border-border/80 shadow-none transition-shadow hover:border-primary/30 hover:shadow-sm">
              <CardHeader>
                <CardTitle className="text-left text-base font-semibold tracking-tight text-foreground group-hover:text-primary">
                  {hook.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Paragraph size="sm" className="line-clamp-2 text-left leading-relaxed">
                  {hook.description}
                </Paragraph>
              </CardContent>
              <CardFooter>
                <Badge variant={getCategoryBadgeVariant(hook.category)} size="sm" pill className="m-0">
                  {hook.category}
                </Badge>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </Box>
    </section>
  );
};

export default HooksSection;
