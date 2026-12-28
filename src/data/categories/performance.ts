import type { HookData } from '@/types/HookData';

export const performanceHooks: HookData[] = [
  {
    name: 'useDebounce',
    path: 'use-debounce',
    description:
      'Debounce a value until it has been stable for the given delay. Ideal for search inputs and other high-frequency updates.',
    category: 'Performance',
    icon: '⚡',
    code: `import { useEffect, useState } from 'react';
import { useDebounce } from 'kalki-ui-hooks';

function Search() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) search(debouncedQuery);
  }, [debouncedQuery]);

  return (
    <input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search…"
    />
  );
}`,
    usage:
      'useDebounce returns a value that updates only after delay milliseconds with no further changes. The input can update every keystroke; the debounced value is what you pass to effects, fetches, or validators. Changing delay or value restarts the timer. The pending timeout is cleared on unmount. This hook debounces a value, not a function.',
    examples: [
      {
        title: 'Search input',
        description: 'Wait until the user pauses typing before querying.',
        code: `function UserSearch() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (!debouncedQuery.trim()) return;
    fetch(\`/api/users?q=\${encodeURIComponent(debouncedQuery)}\`);
  }, [debouncedQuery]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users…" />;
}`,
      },
      {
        title: 'Delayed validation',
        description: 'Validate an email after the user stops typing.',
        code: `const [email, setEmail] = useState('');
const debouncedEmail = useDebounce(email, 500);
const isValid = debouncedEmail.includes('@');`,
      },
      {
        title: 'Filter a list locally',
        description: 'Avoid filtering on every character.',
        code: `const debouncedFilter = useDebounce(filter, 150);
const visible = items.filter((item) => item.includes(debouncedFilter));`,
      },
    ],
    api: {
      parameters: [
        { name: 'value', type: 'T', description: 'Value to debounce.', required: true },
        { name: 'delay', type: 'number', description: 'Delay in milliseconds.', required: true },
      ],
      returns: [
        {
          name: 'debouncedValue',
          type: 'T',
          description: 'Value that updates after the delay of inactivity.',
        },
      ],
    },
    features: ['Generic over any value type', 'Clears the timeout on unmount', 'Restarts when value or delay changes'],
    tags: ['debounce', 'search', 'performance', 'input'],
  },
  {
    name: 'useThrottle',
    path: 'use-throttle',
    description:
      'Throttle a value so it updates at most once per delay window. Useful for resize, scroll, and pointer tracking.',
    category: 'Performance',
    icon: '🚦',
    code: `import { useWindowSize, useThrottle } from 'kalki-ui-hooks';

function ResizeTracker() {
  const { width } = useWindowSize();
  const throttledWidth = useThrottle(width, 200);

  return <p>{throttledWidth}</p>;
}`,
    usage:
      'Unlike debounce, throttle emits the first update immediately, then at most one more update per delay milliseconds. Trailing updates are still flushed after the window so the latest value is not lost. Use it when you want regular samples of a fast-changing value (window size, scroll position) rather than waiting for quiet.',
    examples: [
      {
        title: 'Throttle window width',
        description: 'Recalculate a layout at most every 200ms.',
        code: `const { width } = useWindowSize();
const throttledWidth = useThrottle(width, 200);`,
      },
      {
        title: 'Scroll position',
        description: 'Sample scrollY without rendering on every pixel.',
        code: `const [scrollY, setScrollY] = useState(0);
useEventListener('scroll', () => setScrollY(window.scrollY));
const y = useThrottle(scrollY, 100);`,
      },
    ],
    api: {
      parameters: [
        { name: 'value', type: 'T', description: 'Value to throttle.', required: true },
        {
          name: 'delay',
          type: 'number',
          description: 'Minimum time in milliseconds between updates.',
          required: true,
        },
      ],
      returns: [
        {
          name: 'throttledValue',
          type: 'T',
          description: 'Value limited to at most one update per delay window.',
        },
      ],
    },
    features: ['Leading update plus trailing flush', 'Generic over any value type', 'Automatic timeout cleanup'],
    tags: ['throttle', 'resize', 'scroll', 'performance'],
  },
  {
    name: 'useWhyDidYouUpdate',
    path: 'use-why-did-you-update',
    description:
      'Log which values changed between renders. Pass a name and an object of props or state to compare with Object.is.',
    category: 'Performance',
    icon: '🔍',
    code: `import { useWhyDidYouUpdate } from 'kalki-ui-hooks';

function Profile({ user, theme }: { user: { name: string }; theme: string }) {
  useWhyDidYouUpdate('Profile', { user, theme });
  return <div>{user.name}</div>;
}`,
    usage:
      'On each render after the first, the hook compares the previous and current object with Object.is per key and logs `[why-did-you-update] name { key: { from, to } }` for anything that changed. Use it in development to find unstable object/array props or state that should be memoized. Remove or gate it before shipping.',
    examples: [
      {
        title: 'Track component props',
        description: 'See which prop caused a rerender.',
        code: `useWhyDidYouUpdate('UserCard', { user, selected });`,
      },
      {
        title: 'Include local state',
        description: 'Mix props and state in the inspected object.',
        code: `useWhyDidYouUpdate('Filters', { query, sort, open });`,
      },
    ],
    api: {
      parameters: [
        { name: 'name', type: 'string', description: 'Label printed in the console.', required: true },
        {
          name: 'props',
          type: 'Record<string, unknown>',
          description: 'Values to compare between renders.',
          required: true,
        },
      ],
      returns: [],
    },
    features: ['Object.is per-key comparison', 'Logs from and to for each change', 'Development-only debugging aid'],
    tags: ['debug', 'rerender', 'performance', 'props'],
  },
  {
    name: 'useMemoOne',
    path: 'use-memo-one',
    description:
      'Memoize a value and recompute only when dependencies change by Object.is. Unlike useMemo, it never drops the cache just because React wants to recompute.',
    category: 'Performance',
    icon: '🧠',
    code: `import { useMemoOne } from 'kalki-ui-hooks';

function List({ items }: { items: { id: string; name: string }[] }) {
  const sorted = useMemoOne(
    () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
    [items]
  );

  return (
    <ul>
      {sorted.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}`,
    usage:
      'React may throw away useMemo results as an implementation detail. useMemoOne keeps the previous value until a dependency fails Object.is. Use it for expensive derived data or when referential stability matters to child memo components. Dependencies are compared by length and Object.is, the same idea as useEffect.',
    examples: [
      {
        title: 'Stable sorted list',
        description: 'Avoid re-sorting when items has not changed.',
        code: `const sorted = useMemoOne(() => [...items].sort(byName), [items]);`,
      },
      {
        title: 'Stable option object',
        description: 'Keep a config object identity unless its fields change.',
        code: `const options = useMemoOne(
  () => ({ enabled: true, limit }),
  [limit]
);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'factory',
          type: '() => T',
          description: 'Function that produces the memoized value.',
          required: true,
        },
        {
          name: 'deps',
          type: 'DependencyList',
          description: 'Dependency list compared with Object.is.',
          required: true,
        },
      ],
      returns: [{ name: 'value', type: 'T', description: 'Memoized value from the last time deps changed.' }],
    },
    features: ['Invalidates only when deps change', 'Object.is comparison', 'More predictable than useMemo'],
    tags: ['memo', 'performance', 'referential-stability'],
  },
];
