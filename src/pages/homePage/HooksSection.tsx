import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from 'kalki-ui';
import { getHookByPath, hooksData } from '@/data/hooksData';
import { getCategoryBadgeVariant } from '@/lib/site';
import SectionHeader from '@/components/ui/SectionHeader';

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
      <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          className="mb-0 sm:mb-0"
          eyebrow="Hooks"
          title="Start with these"
          description="A few of the most used hooks. Open any card for docs, examples, and the API."
        />
        <Link to="/hooks" className="shrink-0">
          <Button variant="outline" size="sm" className="font-semibold">
            Browse all {hooksData.length} hooks
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredHooks.map((hook) => (
          <Link key={hook.path} to={`/hooks/${hook.path}`} className="group block h-full">
            <Card className="h-full border-border/80 shadow-none transition-shadow hover:border-primary/30 hover:shadow-sm">
              <CardHeader>
                <CardTitle className="text-left text-base font-semibold tracking-tight text-foreground group-hover:text-primary">
                  {hook.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-2 text-left text-sm leading-relaxed text-muted-foreground">
                  {hook.description}
                </p>
              </CardContent>
              <CardFooter>
                <Badge variant={getCategoryBadgeVariant(hook.category)} size="sm" pill className="m-0">
                  {hook.category}
                </Badge>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default HooksSection;
