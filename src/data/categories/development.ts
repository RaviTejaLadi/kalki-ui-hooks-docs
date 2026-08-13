import type { HookData } from '@/types/HookData';

export const developmentHooks: HookData[] = [
  {
    name: 'useLogger',
    path: 'use-logger',
    description:
      'Log mounts, unmounts, and every render with an optional props snapshot. Intended for development debugging.',
    category: 'Development',
    icon: '📊',
    code: `import { useLogger } from 'kalki-ui-hooks';

function Cart({ items }: { items: string[] }) {
  useLogger('Cart', { items });
  return <p>{items.length} items</p>;
}`,
    usage:
      'useLogger prints `[name] mounted` on mount, `[name] unmounted` on unmount, and `[name] rendered` plus the optional props object on every render. Keep it behind a development check if you do not want logs in production. Pass a label that matches the component so console output is easy to scan.',
    examples: [
      {
        title: 'Trace a component lifecycle',
        description: 'See when a component mounts, renders, and unmounts.',
        code: `useLogger('ProfileCard');`,
      },
      {
        title: 'Inspect values on each render',
        description: 'Log the props or state you care about.',
        code: `useLogger('SearchResults', { query, resultCount: results.length });`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'name',
          type: 'string',
          description: 'Label printed in the console.',
          required: true,
        },
        {
          name: 'props',
          type: 'Record<string, unknown>',
          description: 'Optional values to inspect on each render.',
          required: false,
        },
      ],
      returns: [],
    },
    features: [
      'Mount and unmount logs',
      'Render logging with optional values',
      'Named labels for scanning the console',
    ],
    tags: ['debug', 'logger', 'development', 'console'],
  },
  {
    name: 'useTrace',
    path: 'use-trace',
    description:
      'Log when a tracked value changes. Returns the same value so it can be used inline during development.',
    category: 'Development',
    icon: '🔍',
    code: `import { useState } from 'react';
import { useTrace } from 'kalki-ui-hooks';

function Counter() {
  const [count, setCount] = useState(0);
  useTrace(count, 'count');

  return (
    <button onClick={() => setCount((c) => c + 1)}>{count}</button>
  );
}`,
    usage:
      'useTrace compares the previous and current value with Object.is and logs `{ from, to }` when they differ. The optional name defaults to `"value"`. The hook returns the same value, so you can wrap an expression without changing behavior. Use it to debug state, props, or derived values.',
    examples: [
      {
        title: 'Watch a state value',
        description: 'Log every change to count.',
        code: `const [count, setCount] = useState(0);
useTrace(count, 'count');`,
      },
      {
        title: 'Use inline',
        description: 'Trace a value without introducing another variable.',
        code: `const visibleItems = useTrace(items.filter(isVisible), 'visibleItems');`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'value',
          type: 'T',
          description: 'Value to watch across renders.',
          required: true,
        },
        {
          name: 'name',
          type: 'string',
          description: 'Label printed in the console.',
          required: false,
          default: '"value"',
        },
      ],
      returns: [
        {
          name: 'value',
          type: 'T',
          description: 'The same value that was passed in, so the hook can be used inline.',
        },
      ],
    },
    features: [
      'Logs only when the value actually changes',
      'Object.is comparison',
      'Returns the value for inline use',
    ],
    tags: ['debug', 'trace', 'development', 'console'],
  },
];
