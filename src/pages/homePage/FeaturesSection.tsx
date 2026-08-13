import { Card, CardContent, CardHeader, CardTitle } from 'kalki-ui';
import { Code2, Layers, ShieldCheck, Sparkles, Type, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

interface FeaturesProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const featureList: FeaturesProps[] = [
  {
    id: 'api',
    title: 'Simple, predictable APIs',
    description: 'Each hook is designed around a small surface so you can drop it in and keep moving.',
    icon: Zap,
  },
  {
    id: 'typescript',
    title: 'TypeScript-first',
    description: 'Full type inference and IntelliSense so mistakes show up in the editor, not in production.',
    icon: Type,
  },
  {
    id: 'coverage',
    title: 'Broad hook coverage',
    description:
      'State, storage, network, timers, DOM events, and more — organized by the problems you actually solve.',
    icon: Layers,
  },
  {
    id: 'docs',
    title: 'Examples in every page',
    description: 'Usage, API tables, and copy-ready snippets live next to each hook so you never hunt for a signature.',
    icon: Code2,
  },
  {
    id: 'quality',
    title: 'Production patterns',
    description:
      'Cleanup, SSR-safe defaults, and React best practices are baked in so you do not relearn them per hook.',
    icon: ShieldCheck,
  },
  {
    id: 'dx',
    title: 'Built for product teams',
    description: 'Consistent naming, category navigation, and a design system shared with the rest of Kalki UI.',
    icon: Sparkles,
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="section-muted">
      <div className="container relative py-16 sm:py-20">
        <SectionHeader
          eyebrow="Why Kalki UI Hooks"
          title="Built for serious product teams"
          description="Everything you need to assemble modern React behavior with consistency and speed."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureList.map(({ id, title, description, icon: Icon }) => (
            <Card key={id} className="h-full border-border/80 bg-card shadow-none transition-shadow hover:shadow-sm">
              <CardHeader className="space-y-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted/60 text-foreground">
                  <Icon className="size-4" strokeWidth={1.75} />
                </div>
                <CardTitle className="text-left text-base font-semibold tracking-tight text-foreground">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-left text-sm leading-relaxed text-muted-foreground">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
