import type { HookData } from '@/types/HookData';

export const useCounter: HookData = {
  name: 'useCounter',
  path: 'use-counter',
  description:
    'Numeric state with increment, decrement, set, and reset. Optional min, max, and step clamp every write.',
  category: 'State Management',
  icon: '🔢',
  code: `import { useCounter } from 'kalki-ui-hooks';

function Quantity() {
  const { count, increment, decrement, reset, set } = useCounter(1, {
    min: 1,
    max: 10,
    step: 1,
  });

  return (
    <div>
      <p>{count}</p>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
      <button onClick={() => set(5)}>Set 5</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  usage:
    'count starts at initialValue (default 0), clamped into min/max when those options are set. increment and decrement move by step (default 1) and never cross the bounds. set(value) also clamps. reset() restores the clamped initial value. Use it for quantity pickers, pagination, and scores.',
  examples: [
    {
      title: 'Bounded quantity',
      description: 'Never go below 1 or above 10 in a shopping cart.',
      code: `function CartQuantity() {
  const { count, increment, decrement } = useCounter(1, { min: 1, max: 10 });

  return (
    <div>
      <button onClick={decrement} disabled={count <= 1}>−</button>
      <span>{count}</span>
      <button onClick={increment} disabled={count >= 10}>+</button>
    </div>
  );
}`,
    },
    {
      title: 'Custom step',
      description: 'Jump by 5 on each click.',
      code: `const { count, increment } = useCounter(0, { step: 5, max: 100 });`,
    },
    {
      title: 'Jump to a value',
      description: 'set still respects min and max.',
      code: `const { set, reset } = useCounter(0, { min: 0, max: 10 });
set(99); // becomes 10
reset();`,
    },
  ],
  api: {
    parameters: [
      {
        name: 'initialValue',
        type: 'number',
        description: 'Starting count, clamped into min/max.',
        required: false,
        default: '0',
      },
      {
        name: 'options.min',
        type: 'number',
        description: 'Lower bound.',
        required: false,
        default: '-Infinity',
      },
      {
        name: 'options.max',
        type: 'number',
        description: 'Upper bound.',
        required: false,
        default: 'Infinity',
      },
      {
        name: 'options.step',
        type: 'number',
        description: 'Amount added or subtracted by increment/decrement.',
        required: false,
        default: '1',
      },
    ],
    returns: [
      { name: 'count', type: 'number', description: 'Current counter value.' },
      { name: 'increment', type: '() => void', description: 'Increase by step, clamped to max.' },
      { name: 'decrement', type: '() => void', description: 'Decrease by step, clamped to min.' },
      { name: 'set', type: '(value: number) => void', description: 'Set a value, clamped to min/max.' },
      { name: 'reset', type: '() => void', description: 'Restore the clamped initial value.' },
    ],
  },
  features: ['min, max, and step', 'Clamped set and reset', 'Stable increment/decrement callbacks'],
  tags: ['counter', 'number', 'state', 'bounds'],
};
