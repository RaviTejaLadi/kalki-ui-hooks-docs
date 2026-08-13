import { Badge, Button } from 'kalki-ui';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingShapes } from './FloatingShapes';
import { ReactLogo, TailwindLogo, TypeScriptLogo } from './Logos';
import { TextReveal } from './animations/TextReveal';
import { GradientText } from './animations/GradientText';
import { hooksData } from '@/data/hooksData';

export const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden border-b border-border/60">
      <FloatingShapes />
      <div className="relative mx-auto grid max-w-screen-xl place-items-center gap-8 px-6 py-24 md:py-32 lg:px-8">
        <div className="space-y-8 text-center">
          <TextReveal delay={100}>
            <div className="flex items-center justify-center gap-5 opacity-80">
              <ReactLogo />
              <TypeScriptLogo />
              <TailwindLogo />
            </div>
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
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <GradientText delay={400}>
                <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">Kalki UI Hooks</h1>
              </GradientText>
              <p className="mx-auto max-w-xl text-balance text-base font-medium text-muted-foreground md:text-lg">
                A TypeScript-first collection of custom React hooks — tested, documented, and ready to drop into your
                product.
              </p>
            </div>
          </TextReveal>

          <TextReveal delay={550}>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/hooks">
                <Button size="sm" className="group/arrow min-w-[10rem] font-semibold">
                  Explore hooks
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover/arrow:translate-x-0.5" />
                </Button>
              </Link>
              <a href="#quick-start">
                <Button size="sm" variant="outline" className="min-w-[10rem] font-semibold">
                  <BookOpen className="mr-2 size-4" />
                  Get started
                </Button>
              </a>
            </div>
          </TextReveal>
        </div>
      </div>
    </section>
  );
};
