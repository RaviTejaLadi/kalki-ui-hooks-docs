import { useBreakpoint, useMediaQuery, useOrientation, useWindowSize } from 'kalki-ui-hooks';
import { DemoHint, DemoStack, DemoValue } from './ui';

export function UseMediaQueryDemo() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <DemoStack>
      <DemoValue label="(min-width: 1024px)" value={isDesktop ? 'matches' : 'no match'} />
      <DemoValue label="prefers-reduced-motion" value={reduceMotion ? 'reduce' : 'no preference'} />
      <DemoHint>Resize the window to see the first query change.</DemoHint>
    </DemoStack>
  );
}

export function UseWindowSizeDemo() {
  const { width, height } = useWindowSize();

  return (
    <DemoStack>
      <DemoValue label="width" value={width} />
      <DemoValue label="height" value={height} />
    </DemoStack>
  );
}

export function UseBreakpointDemo() {
  const { breakpoint, isMobile, width } = useBreakpoint();

  return (
    <DemoStack>
      <DemoValue label="breakpoint" value={breakpoint} />
      <DemoValue label="isMobile" value={isMobile ? 'true' : 'false'} />
      <DemoValue label="width" value={width} />
    </DemoStack>
  );
}

export function UseOrientationDemo() {
  const { angle, type, isPortrait, isLandscape } = useOrientation();

  return (
    <DemoStack>
      <DemoValue label="type" value={type ?? '—'} />
      <DemoValue label="angle" value={`${angle}°`} />
      <DemoValue label="isPortrait" value={isPortrait ? 'true' : 'false'} />
      <DemoValue label="isLandscape" value={isLandscape ? 'true' : 'false'} />
    </DemoStack>
  );
}
