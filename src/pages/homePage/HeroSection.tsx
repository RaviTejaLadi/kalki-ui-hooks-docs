import { Badge, Box, Heading, LinkButton, LinkIcon, LinkText, Paragraph, Stack } from 'kalki-ui';
import { ArrowRight, BookOpen } from 'lucide-react';
import { FloatingShapes } from './FloatingShapes';
import { ReactLogo, TailwindLogo, TypeScriptLogo } from './Logos';
import { TextReveal } from './animations/TextReveal';
import { GradientText } from './animations/GradientText';
import { hooksData } from '@/data/hooksData';

export const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden border-b border-border/60">
      <FloatingShapes />
      <Box className="relative mx-auto grid max-w-screen-xl place-items-center gap-8 px-6 py-24 md:py-32 lg:px-8">
        <Box className="space-y-8 text-center">
          <TextReveal delay={100}>
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={20} className="opacity-80">
              <ReactLogo />
              <TypeScriptLogo />
              <TailwindLogo />
            </Stack>
          </TextReveal>

          <TextReveal delay={200}>
            <Badge
              variant="outline"
              size="sm"
              pill
              className="border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur"
            >
              {hooksData.length}+ production-ready React hooks
            </Badge>
          </TextReveal>

          <TextReveal delay={350}>
            <Box className="mx-auto max-w-3xl space-y-4 text-center">
              <GradientText delay={400}>
                <Heading as="h1" className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                  Kalki UI Hooks
                </Heading>
              </GradientText>
              <Paragraph
                size="lg"
                className="mx-auto max-w-xl text-balance text-base font-medium text-muted-foreground md:text-lg"
              >
                A TypeScript-first collection of custom React hooks — tested, documented, and ready to drop into your
                product.
              </Paragraph>
            </Box>
          </TextReveal>

          <TextReveal delay={550}>
            <Stack
              direction="column"
              alignItems="center"
              justifyContent="center"
              spacing={12}
              className="sm:flex-row"
            >
              <LinkButton to="/hooks" size="sm" className="group/arrow min-w-[10rem] font-semibold">
                <LinkText>Explore hooks</LinkText>
                <LinkIcon>
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover/arrow:translate-x-0.5" />
                </LinkIcon>
              </LinkButton>
              <LinkButton to="#quick-start" size="sm" variant="outline" className="min-w-[10rem] font-semibold">
                <LinkIcon>
                  <BookOpen className="mr-2 size-4" />
                </LinkIcon>
                <LinkText>Get started</LinkText>
              </LinkButton>
            </Stack>
          </TextReveal>
        </Box>
      </Box>
    </section>
  );
};
