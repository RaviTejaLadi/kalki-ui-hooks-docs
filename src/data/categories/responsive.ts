import type { HookData } from '@/types/HookData';

export const responsiveHooks: HookData[] = [
  {
    name: 'useMediaQuery',
    path: 'use-media-query',
    description:
      'Subscribe to a CSS media query and return whether it currently matches. Updates live as the viewport or preferences change.',
    category: 'Responsive',
    icon: '📱',
    code: `import { useMediaQuery } from 'kalki-ui-hooks';

function Sidebar() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  return isDesktop ? <DesktopNav /> : <MobileNav />;
}`,
    usage:
      'Pass any valid CSS media query string, including width, hover, and prefers-reduced-motion. The hook reads matchMedia on mount, listens for change events, and cleans up the listener. During SSR it returns false because window is unavailable. Keep the query string stable — a new string resubscribes.',
    examples: [
      {
        title: 'Desktop vs mobile layout',
        description: 'Switch navigation at the lg breakpoint.',
        code: `function Header() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  return isDesktop ? <DesktopNav /> : <MobileMenu />;
}`,
      },
      {
        title: 'Reduced motion',
        description: 'Disable animation when the user prefers reduced motion.',
        code: `const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
const duration = reduceMotion ? 0 : 300;`,
      },
      {
        title: 'Hover-capable pointers',
        description: 'Show hover tooltips only on devices that can hover.',
        code: `const canHover = useMediaQuery('(hover: hover)');`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'query',
          type: 'string',
          description: 'CSS media query, for example "(min-width: 768px)".',
          required: true,
        },
      ],
      returns: [
        {
          name: 'matches',
          type: 'boolean',
          description: 'True when the query currently matches.',
        },
      ],
    },
    features: [
      'Live matchMedia subscription',
      'Works with any CSS media query',
      'SSR-safe (returns false on the server)',
    ],
    tags: ['media-query', 'responsive', 'matchMedia', 'breakpoint'],
  },
  {
    name: 'useWindowSize',
    path: 'use-window-size',
    description: 'Track the current window innerWidth and innerHeight and update on resize.',
    category: 'Responsive',
    icon: '🪟',
    code: `import { useWindowSize } from 'kalki-ui-hooks';

function ViewportLabel() {
  const { width, height } = useWindowSize();
  return <p>{width} × {height}</p>;
}`,
    usage:
      'Returns `{ width, height }` from window.innerWidth / innerHeight. A resize listener keeps the values current and is removed on unmount. On the server both values are 0. For layout decisions prefer useMediaQuery or useBreakpoint so you are not re-rendering on every pixel change. Pair with useThrottle if you need the raw size but want fewer updates.',
    examples: [
      {
        title: 'Show the viewport',
        description: 'Display width and height for debugging.',
        code: `const { width, height } = useWindowSize();`,
      },
      {
        title: 'Throttle resize updates',
        description: 'Limit how often a chart recalculates.',
        code: `const { width } = useWindowSize();
const throttledWidth = useThrottle(width, 200);`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'width', type: 'number', description: 'window.innerWidth, or 0 during SSR.' },
        { name: 'height', type: 'number', description: 'window.innerHeight, or 0 during SSR.' },
      ],
    },
    features: ['Live resize updates', 'SSR-safe zeros on the server', 'Automatic listener cleanup'],
    tags: ['window', 'resize', 'viewport', 'responsive'],
  },
  {
    name: 'useBreakpoint',
    path: 'use-breakpoint',
    description:
      'Resolve the active named breakpoint from window width. Defaults to Tailwind-style xs, sm, md, lg, xl, and 2xl.',
    category: 'Responsive',
    icon: '📐',
    code: `import { useBreakpoint } from 'kalki-ui-hooks';

function Layout() {
  const { breakpoint, isMobile, width } = useBreakpoint();

  return (
    <p>
      {isMobile ? 'Mobile' : breakpoint} ({width}px)
    </p>
  );
}`,
    usage:
      'Breakpoints are min-width values in pixels. The active name is the largest breakpoint whose min-width is still ≤ current width. Default map (also exported as defaultBreakpoints): xs 0, sm 640, md 768, lg 1024, xl 1280, 2xl 1536. isMobile is true when width is below the sm value (custom sm if you pass your own map). Pass a custom record to match your design tokens.',
    examples: [
      {
        title: 'Default Tailwind breakpoints',
        description: 'Read the current name and a mobile flag.',
        code: `const { breakpoint, isMobile } = useBreakpoint();`,
      },
      {
        title: 'Custom breakpoints',
        description: 'Supply your own named min-widths.',
        code: `const { breakpoint } = useBreakpoint({
  compact: 0,
  comfortable: 900,
  wide: 1400,
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'breakpoints',
          type: 'Record<string, number>',
          description: 'Named min-width breakpoints in pixels.',
          required: false,
          default: '{ xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 }',
        },
      ],
      returns: [
        { name: 'breakpoint', type: 'T', description: 'Name of the active breakpoint.' },
        { name: 'width', type: 'number', description: 'Current window width.' },
        { name: 'isMobile', type: 'boolean', description: 'True when width is below the sm breakpoint (default 640).' },
      ],
    },
    features: ['Tailwind-style defaults', 'Custom breakpoint maps', 'isMobile convenience flag'],
    tags: ['breakpoint', 'tailwind', 'responsive', 'layout'],
  },
  {
    name: 'useOrientation',
    path: 'use-orientation',
    description: 'Track device orientation: angle, Screen Orientation type, and portrait / landscape flags.',
    category: 'Responsive',
    icon: '🔄',
    code: `import { useOrientation } from 'kalki-ui-hooks';

function RotateHint() {
  const { isPortrait, angle, type } = useOrientation();

  if (!isPortrait) return null;
  return <p>Rotate for a better view ({type}, {angle}°)</p>;
}`,
    usage:
      'isPortrait / isLandscape come from comparing innerHeight and innerWidth, so they work even when Screen Orientation is missing. type uses screen.orientation.type when available, otherwise "portrait" or "landscape". angle uses screen.orientation.angle or window.orientation. Listeners cover orientationchange, resize, and screen.orientation change.',
    examples: [
      {
        title: 'Portrait-only hint',
        description: 'Ask the user to rotate a game or video.',
        code: `const { isPortrait } = useOrientation();
return isPortrait ? <p>Rotate your device</p> : <Game />;`,
      },
      {
        title: 'Read the angle',
        description: 'Use the numeric orientation for canvas or camera UI.',
        code: `const { angle, type } = useOrientation();`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'angle', type: 'number', description: 'Orientation angle in degrees.' },
        {
          name: 'type',
          type: 'OrientationType',
          description: 'Screen orientation type, or portrait/landscape fallback.',
        },
        { name: 'isPortrait', type: 'boolean', description: 'True when the viewport is taller than it is wide.' },
        { name: 'isLandscape', type: 'boolean', description: 'True when the viewport is wider than it is tall.' },
      ],
    },
    features: ['Portrait and landscape flags', 'Angle and orientation type', 'Works without Screen Orientation API'],
    tags: ['orientation', 'portrait', 'landscape', 'mobile'],
  },
];
