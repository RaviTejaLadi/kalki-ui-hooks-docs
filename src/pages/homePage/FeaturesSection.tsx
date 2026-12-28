import {
  Badge,
  Box,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
} from 'kalki-ui';
import { Code2, Layers, ShieldCheck, Sparkles, Type, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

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
      <Box className="container relative py-16 sm:py-20">
        <SectionHeader
          variant="transparent"
          size="lg"
          align="left"
          className="mb-10 max-w-2xl px-0 py-0 sm:mb-12 sm:px-0 sm:py-0"
        >
          <Badge variant="primary" size="sm" pill className="mb-1 text-[11px] uppercase tracking-[0.16em]">
            Why Kalki UI Hooks
          </Badge>
          <SectionHeaderTitle className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built for serious product teams
          </SectionHeaderTitle>
          <SectionHeaderSubTitle className="max-w-xl text-base sm:text-[1.05rem]">
            Everything you need to assemble modern React behavior with consistency and speed.
          </SectionHeaderSubTitle>
        </SectionHeader>
        <Box className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureList.map(({ id, title, description, icon: Icon }) => (
            <Card key={id} className="h-full border-border/80 bg-card shadow-none transition-shadow hover:shadow-sm">
              <CardHeader className="space-y-3">
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  className="h-9 w-9 rounded-md border border-border bg-muted/60 text-foreground"
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                </Box>
                <CardTitle className="text-left text-base font-semibold tracking-tight text-foreground">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-left text-sm leading-relaxed text-muted-foreground">
                {description}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </section>
  );
};
