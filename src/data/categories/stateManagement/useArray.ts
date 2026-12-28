import type { HookData } from '@/types/HookData';

export const useArray: HookData = {
  name: 'useArray',
  path: 'use-array',
  description:
    'Array state with immutable helpers: push, pop, shift, unshift, insert, update, remove, filter, replace, clear, and reset.',
  category: 'State Management',
  icon: '📋',
  code: `import { useArray } from 'kalki-ui-hooks';

function TodoList() {
  const { array: todos, push, remove, update, clear } = useArray<string>([
    'Learn React',
    'Build something',
  ]);

  return (
    <div>
      <button onClick={() => push(\`Todo \${Date.now()}\`)}>Add</button>
      <button onClick={clear}>Clear</button>
      {todos.map((todo, index) => (
        <div key={index}>
          <span>{todo}</span>
          <button onClick={() => update(index, \`\${todo} ✓\`)}>Done</button>
          <button onClick={() => remove(index)}>Remove</button>
        </div>
      ))}
    </div>
  );
}`,
  usage:
    'Every mutator copies the array before changing it, so React always sees a new reference. push/unshift add items; pop/shift remove from the ends and synchronously return the removed item (via an internal ref, so return values stay reliable under batched updates). remove(index), insert(index, item), and update(index, item) work by index. filter(predicate) and replace(oldItem, newItem) rewrite the list. set(newArray) replaces everything; reset() restores the initial snapshot; clear() empties the list.',
  examples: [
    {
      title: 'Todo list',
      description: 'Push items and remove by index.',
      code: `const { array, push, remove } = useArray<string>([]);
push('Write docs');
remove(0);`,
    },
    {
      title: 'Insert and update',
      description: 'Splice-style edits without mutating the current array.',
      code: `const { insert, update } = useArray(['a', 'c']);
insert(1, 'b'); // ['a', 'b', 'c']
update(0, 'A');`,
    },
    {
      title: 'Filter and replace',
      description: 'Drop items or swap a value everywhere it appears.',
      code: `const { filter, replace } = useArray([1, 2, 2, 3]);
filter((n) => n !== 2);
replace(3, 4);`,
    },
  ],
  api: {
    parameters: [
      {
        name: 'initialArray',
        type: 'T[]',
        description: 'Initial array. Copied into state.',
        required: false,
        default: '[]',
      },
    ],
    returns: [
      { name: 'array', type: 'T[]', description: 'Current array state.' },
      { name: 'set', type: '(newArray: T[]) => void', description: 'Replace the entire array.' },
      { name: 'push', type: '(item: T) => void', description: 'Append an item.' },
      { name: 'pop', type: '() => T | undefined', description: 'Remove the last item.' },
      { name: 'unshift', type: '(item: T) => void', description: 'Prepend an item.' },
      { name: 'shift', type: '() => T | undefined', description: 'Remove the first item.' },
      { name: 'remove', type: '(index: number) => void', description: 'Remove the item at index.' },
      { name: 'insert', type: '(index: number, item: T) => void', description: 'Insert an item at index.' },
      { name: 'update', type: '(index: number, item: T) => void', description: 'Replace the item at index.' },
      { name: 'clear', type: '() => void', description: 'Empty the array.' },
      {
        name: 'filter',
        type: '(predicate: (item: T, index: number) => boolean) => void',
        description: 'Keep items that match the predicate.',
      },
      { name: 'replace', type: '(oldItem: T, newItem: T) => void', description: 'Replace every matching item.' },
      { name: 'reset', type: '() => void', description: 'Restore the initial array.' },
    ],
  },
  features: ['Immutable updates', 'Index and value helpers', 'Generic item type', 'reset to the initial snapshot'],
  tags: ['array', 'list', 'collection', 'state'],
};
