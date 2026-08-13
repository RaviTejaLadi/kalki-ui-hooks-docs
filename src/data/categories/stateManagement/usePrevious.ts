import type { HookData } from '@/types/HookData';

export const usePrevious: HookData = {
  name: 'usePrevious',
  path: 'use-previous',
  description:
    'Return the value from the previous render. Undefined on the first render. Useful for comparisons, transitions, and change detection.',
  category: 'State Management',
  icon: '⬅️',
  code: `import { useState } from 'react';
import { usePrevious } from 'kalki-ui-hooks';

function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount ?? 'n/a'}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
}`,
  usage:
    'usePrevious stores the last rendered value in a ref and updates it after paint, so during the current render you still see the previous one. On the first render it returns undefined — use ?? or a type guard. It works with any type: numbers, objects, or props. Combine it with an effect when you need to run logic only if a value actually changed.',
  examples: [
    {
      title: 'Compare current and previous',
      description: 'Show both values in the UI.',
      code: `const prevCount = usePrevious(count);
<p>{prevCount} → {count}</p>`,
    },
    {
      title: 'Fetch when an id changes',
      description: 'Skip work when the prop is unchanged.',
      code: `const prevUserId = usePrevious(userId);

useEffect(() => {
  if (userId !== prevUserId) fetchUser(userId).then(setUser);
}, [userId, prevUserId]);`,
    },
  ],
  api: {
    parameters: [
      {
        name: 'value',
        type: 'T',
        description: 'Value to remember from the last render.',
        required: true,
      },
    ],
    returns: [
      {
        name: 'previousValue',
        type: 'T | undefined',
        description: 'Value from the previous render, or undefined on the first render.',
      },
    ],
  },
  features: [
    'Works with any type',
    'Undefined on first render',
    'No extra re-render of its own',
  ],
  tags: ['previous', 'history', 'compare', 'state'],
};
