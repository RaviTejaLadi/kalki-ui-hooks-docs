import type { HookData } from '@/types/HookData';

export const animationHooks: HookData[] = [
  {
    name: 'useAnimation',
    path: 'use-animation',
    description:
      'Drive a 0–1 animation progress value with play, pause, stop, and reset. Optional duration, easing, and autoplay.',
    category: 'Animation',
    icon: '🎬',
    code: `import { useAnimation } from 'kalki-ui-hooks';

function FadeIn() {
  const { progress, isPlaying, play, pause, stop } = useAnimation({
    duration: 400,
    autoplay: true,
  });

  return (
    <div>
      <div style={{ opacity: progress }}>Hello</div>
      <button onClick={isPlaying ? pause : play}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}`,
    usage:
      'useAnimation exposes progress from 0 to 1 after the optional easing function. duration defaults to 1000ms (values <= 0 jump immediately to easing(1)) and easing defaults to linear. autoplay starts the animation on mount. Elapsed time is tracked linearly so pause() and play() resume accurately even with non-linear easing functions. stop() and reset() both return to 0 and stop playing. Pair progress with CSS transforms, opacity, or SVG stroke dashoffset.',
    examples: [
      {
        title: 'Fade in on mount',
        description: 'Autoplay a short opacity animation.',
        code: `const { progress } = useAnimation({ duration: 400, autoplay: true });

<div style={{ opacity: progress }}>Welcome</div>`,
      },
      {
        title: 'Custom easing',
        description: 'Ease the progress curve instead of using a linear mapping.',
        code: `const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function SlideCard() {
  const { progress, play } = useAnimation({ duration: 600, easing: easeOut });

  return (
    <>
      <button onClick={play}>Animate</button>
      <div style={{ transform: \`translateX(\${(1 - progress) * 40}px)\`, opacity: progress }}>
        Sliding card
      </div>
    </>
  );
}`,
      },
      {
        title: 'Playback controls',
        description: 'Build a simple player with play, pause, and reset.',
        code: `function ProgressPlayer() {
  const { progress, isPlaying, play, pause, reset } = useAnimation({
    duration: 2000,
  });

  return (
    <div>
      <progress value={progress} max={1} />
      <button onClick={isPlaying ? pause : play}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'options.duration',
          type: 'number',
          description: 'Animation duration in milliseconds.',
          required: false,
          default: '1000',
        },
        {
          name: 'options.easing',
          type: '(t: number) => number',
          description: 'Maps linear 0–1 time to eased 0–1 progress.',
          required: false,
          default: 'linear',
        },
        {
          name: 'options.autoplay',
          type: 'boolean',
          description: 'Start playing when the component mounts.',
          required: false,
          default: 'false',
        },
      ],
      returns: [
        { name: 'progress', type: 'number', description: 'Eased progress from 0 to 1.' },
        { name: 'isPlaying', type: 'boolean', description: 'Whether the animation is currently running.' },
        { name: 'play', type: '() => void', description: 'Play or resume from the current progress.' },
        { name: 'pause', type: '() => void', description: 'Pause at the current progress.' },
        { name: 'stop', type: '() => void', description: 'Stop and reset progress to 0.' },
        { name: 'reset', type: '() => void', description: 'Reset progress to 0 without playing.' },
      ],
    },
    features: [
      '0–1 progress for CSS or SVG',
      'Play, pause, stop, and reset',
      'Optional easing function',
      'Autoplay on mount',
    ],
    tags: ['animation', 'progress', 'easing', 'raf'],
  },
  {
    name: 'useSpring',
    path: 'use-spring',
    description:
      'Animate a number toward a target with spring physics. Adjust stiffness, damping, mass, and snap precision.',
    category: 'Animation',
    icon: '🌀',
    code: `import { useState } from 'react';
import { useSpring } from 'kalki-ui-hooks';

function AnimatedCounter() {
  const [target, setTarget] = useState(0);
  const animated = useSpring(target);

  return (
    <div>
      <p>{Math.round(animated)}</p>
      <button onClick={() => setTarget(target + 10)}>+10</button>
    </div>
  );
}`,
    usage:
      'useSpring returns the current animated value as it springs toward target using frame-rate-independent delta timing (clamped for background tabs). Defaults are stiffness 170, damping 26, mass 1, and precision 0.01. When remaining displacement and velocity fall below precision, the value snaps to the target. Use it for counters, widths, positions, or any numeric UI property that should feel physical rather than linear.',
    examples: [
      {
        title: 'Spring a counter',
        description: 'Round the animated value for display.',
        code: `const animated = useSpring(value);
return <p>{Math.round(animated)}</p>;`,
      },
      {
        title: 'Softer motion',
        description: 'Lower stiffness and raise damping for a slower settle.',
        code: `function SmoothBadge({ open }: { open: boolean }) {
  const scale = useSpring(open ? 1 : 0.85, {
    stiffness: 120,
    damping: 20,
    mass: 1,
  });

  return <div style={{ transform: \`scale(\${scale})\` }}>Badge</div>;
}`,
      },
      {
        title: 'Animate layout values',
        description: 'Drive width or translate from a numeric target.',
        code: `function ExpandablePanel({ expanded }: { expanded: boolean }) {
  const width = useSpring(expanded ? 320 : 64);

  return <aside style={{ width }}>{expanded ? 'Expanded' : 'Rail'}</aside>;
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'target',
          type: 'number',
          description: 'Value the spring moves toward.',
          required: true,
        },
        {
          name: 'config.stiffness',
          type: 'number',
          description: 'Spring stiffness. Higher values snap faster.',
          required: false,
          default: '170',
        },
        {
          name: 'config.damping',
          type: 'number',
          description: 'Friction applied to velocity.',
          required: false,
          default: '26',
        },
        {
          name: 'config.mass',
          type: 'number',
          description: 'Simulated mass of the moving value.',
          required: false,
          default: '1',
        },
        {
          name: 'config.precision',
          type: 'number',
          description: 'Snap to the target when remaining motion is smaller than this.',
          required: false,
          default: '0.01',
        },
      ],
      returns: [{ name: 'value', type: 'number', description: 'Current animated value.' }],
    },
    features: [
      'Spring physics without extra libraries',
      'Configurable stiffness, damping, and mass',
      'Snaps when motion is below precision',
      'Works with any numeric UI property',
    ],
    tags: ['spring', 'animation', 'physics', 'motion'],
  },
];
