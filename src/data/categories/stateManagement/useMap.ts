import type { HookData } from '@/types/HookData';

export const useMap: HookData = {
  name: 'useMap',
  path: 'use-map',
  description:
    'Reactive Map state with get, set, has, delete, clear, reset, and setMultiple. Each update clones the Map so React re-renders.',
  category: 'State Management',
  icon: '🗺️',
  code: `import { useMap } from 'kalki-ui-hooks';

function UserSettings() {
  const { get, set, delete: remove, size, reset } = useMap<string, string>([
    ['theme', 'dark'],
    ['language', 'en'],
  ]);

  return (
    <div>
      <p>Theme: {get('theme')}</p>
      <p>{size} settings</p>
      <button onClick={() => set('theme', 'light')}>Light</button>
      <button onClick={() => remove('language')}>Remove language</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  usage:
    'Initialize with an array of [key, value] tuples or an existing Map. Mutators copy the Map before changing it so identity changes and subscribers re-render. delete is a reserved word in JS — rename it when you destructure (`delete: remove`); it reliably returns whether the key existed. keys(), values(), and entries() return iterators from the current Map. setMultiple merges many entries in one update. reset() restores the initial entries; clear() empties the Map.',
  examples: [
    {
      title: 'Settings map',
      description: 'Store string keys and values with get/set.',
      code: `const { get, set, has } = useMap<string, string>([
  ['theme', 'dark'],
]);

set('theme', 'light');
has('theme'); // true`,
    },
    {
      title: 'Batch updates',
      description: 'Merge several entries without multiple renders.',
      code: `const { setMultiple } = useMap<string, number>();
setMultiple([
  ['a', 1],
  ['b', 2],
]);`,
    },
    {
      title: 'Iterate entries',
      description: 'Render the current Map as a list.',
      code: `const { map, entries } = useMap<string, number>([['a', 1]]);

Array.from(entries()).map(([key, value]) => (
  <li key={String(key)}>{key}: {value}</li>
));`,
    },
  ],
  api: {
    parameters: [
      {
        name: 'initialEntries',
        type: '[K, V][] | Map<K, V>',
        description: 'Initial map entries.',
        required: false,
        default: '[]',
      },
    ],
    returns: [
      { name: 'map', type: 'Map<K, V>', description: 'Current Map instance.' },
      { name: 'set', type: '(key: K, value: V) => void', description: 'Set a key-value pair.' },
      { name: 'get', type: '(key: K) => V | undefined', description: 'Get a value by key.' },
      { name: 'has', type: '(key: K) => boolean', description: 'Whether the key exists.' },
      { name: 'delete', type: '(key: K) => boolean', description: 'Delete a key. Rename when destructuring.' },
      { name: 'clear', type: '() => void', description: 'Remove all entries.' },
      { name: 'size', type: 'number', description: 'Number of entries.' },
      { name: 'keys', type: '() => IterableIterator<K>', description: 'Iterator of keys.' },
      { name: 'values', type: '() => IterableIterator<V>', description: 'Iterator of values.' },
      { name: 'entries', type: '() => IterableIterator<[K, V]>', description: 'Iterator of entries.' },
      { name: 'reset', type: '() => void', description: 'Restore the initial entries.' },
      {
        name: 'setMultiple',
        type: '(entries: [K, V][] | Map<K, V>) => void',
        description: 'Merge many entries in one update.',
      },
    ],
  },
  features: [
    'Clones the Map on every write',
    'TypeScript key and value generics',
    'Batch setMultiple',
    'reset to the initial snapshot',
  ],
  tags: ['map', 'collection', 'state', 'key-value'],
};
