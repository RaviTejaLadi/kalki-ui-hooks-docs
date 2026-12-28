import type { HookData } from '@/types/HookData';

export const useLocalStorage: HookData = {
  name: 'useLocalStorage',
  path: 'use-local-storage',
  description:
    'useState synced to localStorage. JSON serialization, SSR-safe reads, and a setter that accepts a value or an updater function.',
  category: 'State Management',
  icon: '💾',
  code: `import { useLocalStorage } from 'kalki-ui-hooks';

function ThemePicker() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme}
    </button>
  );
}`,
  usage:
    'The API matches useState: const [value, setValue] = useLocalStorage(key, initialValue). On the first client render (and whenever key changes dynamically) the hook reads JSON from localStorage instead of overwriting the new key with the old value; if missing or invalid it uses initialValue. Every later change is stringified back to localStorage. The setter accepts a value or (prev) => next, same as useState. SSR returns initialValue because window is missing. Quota and private-mode errors are caught and logged rather than thrown. Data persists across tabs and sessions until cleared — it does not sync live across tabs.',
  examples: [
    {
      title: 'Persist a string',
      description: 'Same usage as useState, with a storage key.',
      code: `function Greeting() {
  const [username, setUsername] = useLocalStorage('username', 'Guest');

  return (
    <input
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      placeholder="Your name"
    />
  );
}`,
    },
    {
      title: 'Typed objects',
      description: 'Pass a generic for complex values.',
      code: `type User = { name: string; age: number };

const [user, setUser] = useLocalStorage<User>('user', {
  name: '',
  age: 0,
});`,
    },
    {
      title: 'Updater function',
      description: 'Derive the next value from the previous one.',
      code: `const [count, setCount] = useLocalStorage('count', 0);
setCount((n) => n + 1);`,
    },
  ],
  api: {
    parameters: [
      { name: 'key', type: 'string', description: 'localStorage key.', required: true },
      {
        name: 'initialValue',
        type: 'T',
        description: 'Fallback when the key is missing or cannot be parsed.',
        required: true,
      },
    ],
    returns: [
      { name: 'value', type: 'T', description: 'Current value from state (initialized from localStorage).' },
      {
        name: 'setValue',
        type: 'React.Dispatch<React.SetStateAction<T>>',
        description: 'Update state and persist JSON to localStorage.',
      },
    ],
  },
  features: ['useState-compatible setter', 'JSON serialize / deserialize', 'SSR-safe', 'Errors are caught, not thrown'],
  tags: ['localStorage', 'persistence', 'state', 'ssr'],
};
