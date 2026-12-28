import type { HookData } from '@/types/HookData';

export const utilityHooks: HookData[] = [
  {
    name: 'useIsMounted',
    path: 'use-is-mounted',
    description:
      'Returns a stable function that reports whether the component is still mounted. Use it to skip state updates after unmount.',
    category: 'Utility',
    icon: '🔧',
    code: `import { useState } from 'react';
import { useIsMounted } from 'kalki-ui-hooks';

function Profile() {
  const isMounted = useIsMounted();
  const [data, setData] = useState<string | null>(null);

  const load = async () => {
    const result = await fetch('/api/me').then((res) => res.text());
    if (isMounted()) setData(result);
  };

  return <button onClick={() => void load()}>{data ?? 'Load'}</button>;
}`,
    usage:
      'useIsMounted returns a function, not a boolean. Call isMounted() inside async callbacks or timeouts before setState. The function identity is stable across renders. This avoids the "Can\'t perform a React state update on an unmounted component" warning when a request finishes after navigation.',
    examples: [
      {
        title: 'Guard an async setState',
        description: 'Only update state if the component is still on screen.',
        code: `const isMounted = useIsMounted();

const save = async () => {
  await api.save(form);
  if (isMounted()) setStatus('saved');
};`,
      },
      {
        title: 'Guard a delayed timeout',
        description: 'Skip state updates when a component unmounts before a timer fires.',
        code: `const isMounted = useIsMounted();

const flashSaved = () => {
  setSaved(true);
  setTimeout(() => {
    if (isMounted()) setSaved(false);
  }, 2000);
};`,
      },
      {
        title: 'Combine with AbortController',
        description: 'Cancel network work and double-check mount status before setting state.',
        code: `const isMounted = useIsMounted();

useEffect(() => {
  const controller = new AbortController();
  fetch('/api/stats', { signal: controller.signal })
    .then((res) => res.json())
    .then((json) => {
      if (isMounted()) setStats(json);
    })
    .catch(() => {});
  return () => controller.abort();
}, [isMounted]);`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        {
          name: 'isMounted',
          type: '() => boolean',
          description: 'Returns true while the component is mounted.',
        },
      ],
    },
    features: ['Stable function identity', 'Safe to call from async code', 'Prevents updates after unmount'],
    tags: ['mounted', 'async', 'cleanup', 'utility'],
  },
  {
    name: 'useUpdateEffect',
    path: 'use-update-effect',
    description:
      'A useEffect that skips the first render. It only runs the callback when dependencies change after mount.',
    category: 'Utility',
    icon: '🔄',
    code: `import { useState } from 'react';
import { useUpdateEffect } from 'kalki-ui-hooks';

function UserPanel({ userId }: { userId: string }) {
  const [user, setUser] = useState<string | null>(null);

  useUpdateEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then((res) => res.json())
      .then((data) => setUser(data.name));
  }, [userId]);

  return <p>{user ?? 'Pick a user'}</p>;
}`,
    usage:
      'useUpdateEffect has the same signature as useEffect but ignores the mount render (including React StrictMode double-mount). Use it when the first run would duplicate work already done by initial state, a parent fetch, or a mount-only effect. Return a cleanup function the same way you would from useEffect. The effect still re-runs whenever deps change after mount.',
    examples: [
      {
        title: 'React to later changes only',
        description: 'Skip the initial userId and refetch only when it changes.',
        code: `useUpdateEffect(() => {
  fetchUser(userId).then(setUser);
}, [userId]);`,
      },
      {
        title: 'Log updates without logging mount',
        description: 'Avoid noisy first-render logs.',
        code: `useUpdateEffect(() => {
  console.log('filters changed', filters);
}, [filters]);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'effect',
          type: 'EffectCallback',
          description: 'Effect callback, same as useEffect. May return a cleanup function.',
          required: true,
        },
        {
          name: 'deps',
          type: 'DependencyList',
          description: 'Dependency array, same as useEffect.',
          required: false,
        },
      ],
      returns: [],
    },
    features: ['Skips the mount render', 'Same API as useEffect', 'Supports cleanup functions'],
    tags: ['effect', 'update', 'didUpdate', 'utility'],
  },
  {
    name: 'useMount',
    path: 'use-mount',
    description: 'Run a callback once when the component mounts. Equivalent to componentDidMount.',
    category: 'Utility',
    icon: '🚀',
    code: `import { useState } from 'react';
import { useMount } from 'kalki-ui-hooks';

function Dashboard() {
  const [ready, setReady] = useState(false);

  useMount(() => {
    analytics.page('dashboard');
    setReady(true);
  });

  return <p>{ready ? 'Ready' : 'Starting…'}</p>;
}`,
    usage:
      'useMount runs fn once after mount without requiring you to wrap inline callbacks in useCallback (it keeps the callback in a ref internally). Prefer this over useEffect(() => { ... }, []) when the intent is simply "run on mount".',
    examples: [
      {
        title: 'Initialize once',
        description: 'Fire analytics or load bootstrap data.',
        code: `useMount(() => {
  analytics.page('settings');
});`,
      },
      {
        title: 'Focus an input on mount',
        description: 'Inline callbacks do not re-run on subsequent renders.',
        code: `const inputRef = useRef<HTMLInputElement>(null);

useMount(() => {
  inputRef.current?.focus();
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'fn',
          type: '() => void',
          description: 'Function to run on mount.',
          required: true,
        },
      ],
      returns: [],
    },
    features: ['Mount-only intent in the name', 'Runs after first paint', 'Useful for analytics and bootstrap work'],
    tags: ['mount', 'lifecycle', 'utility'],
  },
  {
    name: 'useUnmount',
    path: 'use-unmount',
    description:
      'Run a callback when the component unmounts. The latest function is always used, so you can close over current state.',
    category: 'Utility',
    icon: '🗑️',
    code: `import { useState } from 'react';
import { useUnmount } from 'kalki-ui-hooks';

function Editor() {
  const [draft, setDraft] = useState('');

  useUnmount(() => {
    if (draft) navigator.sendBeacon('/api/drafts', draft);
  });

  return <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />;
}`,
    usage:
      'useUnmount keeps fn in a ref and calls the latest version in the effect cleanup. Unlike a naive useEffect cleanup, you do not need to put changing values in a dependency array. Use it to close sockets, cancel subscriptions, or persist a last snapshot.',
    examples: [
      {
        title: 'Cleanup on leave',
        description: 'Tear down a subscription when the component unmounts.',
        code: `useUnmount(() => {
  channel.unsubscribe();
});`,
      },
      {
        title: 'Access latest state',
        description: 'The callback always sees the most recent closed-over values.',
        code: `useUnmount(() => {
  console.log('final count', count);
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'fn',
          type: '() => void',
          description: 'Function to run on unmount. The latest version is always called.',
          required: true,
        },
      ],
      returns: [],
    },
    features: ['Always calls the latest callback', 'No stale closures in cleanup', 'Ideal for last-chance persistence'],
    tags: ['unmount', 'lifecycle', 'cleanup', 'utility'],
  },
  {
    name: 'useDeepCompareEffect',
    path: 'use-deep-compare-effect',
    description:
      'useEffect that deep-compares dependency values. Re-runs when object or array contents change, not only when the reference changes.',
    category: 'Utility',
    icon: '🔍',
    code: `import { useState } from 'react';
import { useDeepCompareEffect } from 'kalki-ui-hooks';

function Chart({ filters }: { filters: { from: string; to: string } }) {
  const [rows, setRows] = useState<number[]>([]);

  useDeepCompareEffect(() => {
    loadChart(filters).then(setRows);
  }, [filters]);

  return <p>{rows.length} points</p>;
}`,
    usage:
      'Pass objects or arrays as dependencies without wrapping them in useMemo first. The hook deep-compares the previous and next dependency lists — handling nested objects, arrays, Date, RegExp, Map, Set, NaN (via Object.is), and circular references safely — and treats equal contents as unchanged. Prefer built-in useEffect with primitive deps when possible.',
    examples: [
      {
        title: 'Object query params',
        description: 'Refetch only when filter fields actually change.',
        code: `useDeepCompareEffect(() => {
  fetchResults(query).then(setResults);
}, [query]);`,
      },
      {
        title: 'Array of ids',
        description: 'Treat [1, 2] as equal to a new [1, 2] array.',
        code: `useDeepCompareEffect(() => {
  loadUsers(ids);
}, [ids]);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'effect',
          type: 'EffectCallback',
          description: 'Effect callback to run when deep dependencies change.',
          required: true,
        },
        {
          name: 'deps',
          type: 'DependencyList',
          description: 'Dependency list compared by deep equality.',
          required: false,
        },
      ],
      returns: [],
    },
    features: [
      'Deep equality for objects and arrays',
      'Avoids extra useMemo around object deps',
      'Same callback style as useEffect',
    ],
    tags: ['effect', 'deep-compare', 'object', 'utility'],
  },
  {
    name: 'useIsFirstRender',
    path: 'use-is-first-render',
    description: 'Returns true only on the first render of the component, then false forever after.',
    category: 'Utility',
    icon: '1️⃣',
    code: `import { useIsFirstRender } from 'kalki-ui-hooks';

function Hint() {
  const isFirstRender = useIsFirstRender();
  return <p>{isFirstRender ? 'Welcome' : 'Welcome back'}</p>;
}`,
    usage:
      'useIsFirstRender is a render-time flag, not an effect. On the first render it returns true and immediately flips an internal ref, so later renders in the same component return false. Use it for first-paint-only UI, skipping an animation, or combining with effects that should behave differently on mount.',
    examples: [
      {
        title: 'Skip an enter animation after mount',
        description: 'Disable a CSS transition on the first paint.',
        code: `const isFirstRender = useIsFirstRender();
<div className={isFirstRender ? undefined : 'fade-in'} />`,
      },
      {
        title: 'One-time focus',
        description: 'Focus an input only the first time the component renders.',
        code: `const isFirstRender = useIsFirstRender();

useEffect(() => {
  if (isFirstRender) inputRef.current?.focus();
}, [isFirstRender]);`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        {
          name: 'isFirstRender',
          type: 'boolean',
          description: 'True on the first render, false afterwards.',
        },
      ],
    },
    features: [
      'Render-time flag, no extra effect needed',
      'Stays false after the first paint',
      'Useful for first-visit UI',
    ],
    tags: ['first-render', 'mount', 'utility'],
  },
  {
    name: 'useRenderCount',
    path: 'use-render-count',
    description: 'Count how many times the component has rendered. Helpful when debugging unnecessary updates.',
    category: 'Utility',
    icon: '#️⃣',
    code: `import { useRenderCount } from 'kalki-ui-hooks';

function ExpensiveList({ items }: { items: string[] }) {
  const renderCount = useRenderCount();

  return (
    <div>
      <p>Renders: {renderCount}</p>
      <p>{items.length} items</p>
    </div>
  );
}`,
    usage:
      'The count increments on every render, including the first (so the first paint is 1). Display it in development UI or log a warning when it grows quickly. Pair with useWhyDidYouUpdate to learn why a component rendered.',
    examples: [
      {
        title: 'On-screen counter',
        description: 'Show the render count while tuning memoization.',
        code: `const renderCount = useRenderCount();
return <span>{renderCount}</span>;`,
      },
      {
        title: 'Warn on frequent renders',
        description: 'Log when a component is updating more than expected.',
        code: `const renderCount = useRenderCount();

useEffect(() => {
  if (renderCount > 20) {
    console.warn('Frequent renders', renderCount);
  }
}, [renderCount]);`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        {
          name: 'renderCount',
          type: 'number',
          description: 'How many times this component has rendered, starting at 1.',
        },
      ],
    },
    features: ['Increments on every render', 'No arguments required', 'Pairs well with useWhyDidYouUpdate'],
    tags: ['debug', 'performance', 'renders', 'utility'],
  },
  {
    name: 'useLatest',
    path: 'use-latest',
    description:
      'Return a ref that always holds the latest value. Read it from callbacks and effects without adding the value to their dependency lists.',
    category: 'Utility',
    icon: '📍',
    code: `import { useCallback, useState } from 'react';
import { useLatest } from 'kalki-ui-hooks';

function SubmitForm() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);
  const latestCount = useLatest(count);

  const handleSubmit = useCallback(() => {
    api.submit({ name, count: latestCount.current });
  }, [name, latestCount]);

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}`,
    usage:
      'Assigning to ref.current during render is the point of this hook — it always stores the newest value. Read latest.current inside event handlers, interval callbacks, or effect cleanups that should not re-subscribe when the value changes. This is the same pattern used internally by useTimeout, useInterval, and useEventListener.',
    examples: [
      {
        title: 'Stable callback, fresh state',
        description: 'Keep useCallback deps small without stale values.',
        code: `const latestQuery = useLatest(query);

const onSearch = useCallback(() => {
  runSearch(latestQuery.current);
}, [latestQuery]);`,
      },
      {
        title: 'Effect cleanup with latest data',
        description: 'Log or persist the newest state when a socket closes.',
        code: `const latestMessages = useLatest(messages);

useEffect(() => {
  const ws = new WebSocket(url);
  return () => {
    console.log(latestMessages.current.length);
    ws.close();
  };
}, [url, latestMessages]);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'value',
          type: 'T',
          description: 'Value to keep in the ref.',
          required: true,
        },
      ],
      returns: [
        {
          name: 'ref',
          type: 'MutableRefObject<T>',
          description: 'Ref whose current property is always the latest value.',
        },
      ],
    },
    features: ['Always stores the newest value', 'Avoids stale closures', 'Lets callbacks stay memoized'],
    tags: ['ref', 'latest', 'stale-closure', 'utility'],
  },
];
