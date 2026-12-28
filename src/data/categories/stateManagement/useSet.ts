import type { HookData } from '@/types/HookData';

export const useSet: HookData = {
  name: 'useSet',
  path: 'use-set',
  description:
    'Reactive Set state with add, delete, toggle, membership helpers, and batch add/delete. Each update clones the Set so React re-renders.',
  category: 'State Management',
  icon: '📦',
  code: `import { useSet } from 'kalki-ui-hooks';

function TagSelector() {
  const { has, toggle, toArray, clear } = useSet<string>(['react', 'typescript']);
  const available = ['react', 'typescript', 'javascript', 'node'];

  return (
    <div>
      {available.map((tag) => (
        <button key={tag} onClick={() => toggle(tag)}>
          {tag} {has(tag) ? '✓' : ''}
        </button>
      ))}
      <p>{toArray().join(', ') || 'None selected'}</p>
      <button onClick={clear}>Clear</button>
    </div>
  );
}`,
  usage:
    'Initialize with an array or a Set. add, delete, and toggle copy the Set before changing it. delete is a reserved word — rename it when destructuring; it reliably returns whether the value existed. toArray() is handy for rendering. addMultiple and deleteMultiple apply a batch in one render. isSubsetOf / isSupersetOf compare against another Set. reset() restores the initial values; clear() empties the Set.',
  examples: [
    {
      title: 'Toggle tags',
      description: 'Add a value if missing, remove it if present.',
      code: `const { toggle, has, toArray } = useSet<string>(['react']);
toggle('typescript');`,
    },
    {
      title: 'Batch add and remove',
      description: 'Apply several changes in one update.',
      code: `const { addMultiple, deleteMultiple } = useSet<number>([1]);
addMultiple([2, 3]);
deleteMultiple([1, 2]);`,
    },
    {
      title: 'Subset check',
      description: 'Compare the current set with another collection.',
      code: `const { isSubsetOf, isSupersetOf } = useSet(['a', 'b']);
isSubsetOf(new Set(['a', 'b', 'c'])); // true`,
    },
  ],
  api: {
    parameters: [
      {
        name: 'initialValues',
        type: 'T[] | Set<T>',
        description: 'Initial values for the set.',
        required: false,
        default: '[]',
      },
    ],
    returns: [
      { name: 'set', type: 'Set<T>', description: 'Current Set instance.' },
      { name: 'add', type: '(value: T) => void', description: 'Add a value.' },
      { name: 'has', type: '(value: T) => boolean', description: 'Whether the value exists.' },
      { name: 'delete', type: '(value: T) => boolean', description: 'Remove a value. Rename when destructuring.' },
      { name: 'toggle', type: '(value: T) => void', description: 'Add if missing, remove if present.' },
      { name: 'clear', type: '() => void', description: 'Remove all values.' },
      { name: 'size', type: 'number', description: 'Number of values.' },
      { name: 'values', type: '() => IterableIterator<T>', description: 'Iterator of values.' },
      { name: 'toArray', type: '() => T[]', description: 'Convert the set to an array.' },
      { name: 'reset', type: '() => void', description: 'Restore the initial values.' },
      { name: 'addMultiple', type: '(values: T[] | Set<T>) => void', description: 'Add many values in one update.' },
      {
        name: 'deleteMultiple',
        type: '(values: T[] | Set<T>) => void',
        description: 'Remove many values in one update.',
      },
      { name: 'isSubsetOf', type: '(other: Set<T>) => boolean', description: 'True if every value exists in other.' },
      {
        name: 'isSupersetOf',
        type: '(other: Set<T>) => boolean',
        description: 'True if every value in other exists here.',
      },
    ],
  },
  features: [
    'toggle for selection UIs',
    'Batch add and delete',
    'Subset and superset helpers',
    'toArray for rendering',
  ],
  tags: ['set', 'collection', 'state', 'unique'],
};
