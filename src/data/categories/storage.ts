import type { HookData } from '@/types/HookData';

export const storageHooks: HookData[] = [
  {
    name: 'useCookie',
    path: 'use-cookie',
    description:
      'Read, write, and remove a named browser cookie. Supports days, path, domain, secure, and SameSite options.',
    category: 'Storage',
    icon: '🍪',
    code: `import { useCookie } from 'kalki-ui-hooks';

function ThemePreference() {
  const { value: theme, set, remove } = useCookie('theme', 'light', { days: 30 });

  return (
    <div>
      <p>Theme: {theme}</p>
      <button onClick={() => set('dark')}>Dark</button>
      <button onClick={() => set('light')}>Light</button>
      <button onClick={remove}>Clear</button>
    </div>
  );
}`,
    usage:
      'useCookie reads and URI-decodes the named cookie on mount (and whenever name changes), falling back to defaultValue (null by default). Malformed third-party cookies are skipped safely. set(value, options?) writes the cookie and updates state; default write options merge with per-call overrides without churning callback identities. remove() expires the cookie and sets the value to null. Safe during SSR.',
    examples: [
      {
        title: 'Persist a preference',
        description: 'Keep a theme cookie for 30 days.',
        code: `const { value, set } = useCookie('theme', 'light', { days: 30 });
set('dark');`,
      },
      {
        title: 'Override options per write',
        description: 'Merge extra attributes onto the default options.',
        code: `const { set } = useCookie('session', null, { path: '/', sameSite: 'lax' });
set('abc123', { days: 7, secure: true });`,
      },
      {
        title: 'Remove a cookie',
        description: 'Expire the cookie and clear the React state.',
        code: `const { remove } = useCookie('theme');
remove();`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'name',
          type: 'string',
          description: 'Cookie name.',
          required: true,
        },
        {
          name: 'defaultValue',
          type: 'string | null',
          description: 'Fallback when the cookie is missing.',
          required: false,
          default: 'null',
        },
        {
          name: 'options.days',
          type: 'number',
          description: 'Lifetime in days. Omit for a session cookie.',
          required: false,
        },
        {
          name: 'options.path',
          type: 'string',
          description: 'Cookie path.',
          required: false,
          default: '"/"',
        },
        {
          name: 'options.domain',
          type: 'string',
          description: 'Cookie domain.',
          required: false,
        },
        {
          name: 'options.secure',
          type: 'boolean',
          description: 'Mark the cookie Secure.',
          required: false,
        },
        {
          name: 'options.sameSite',
          type: '"strict" | "lax" | "none"',
          description: 'SameSite attribute.',
          required: false,
          default: '"lax"',
        },
      ],
      returns: [
        { name: 'value', type: 'string | null', description: 'Current cookie value, or null if missing.' },
        {
          name: 'set',
          type: '(value: string, options?: UseCookieOptions) => void',
          description: 'Set or update the cookie.',
        },
        { name: 'remove', type: '() => void', description: 'Expire and clear the cookie.' },
      ],
    },
    features: [
      'SSR-safe cookie reads',
      'Days, path, domain, secure, SameSite',
      'Per-write option overrides',
      'Simple remove helper',
    ],
    tags: ['cookie', 'storage', 'preference', 'ssr'],
  },
  {
    name: 'useIndexedDB',
    path: 'use-indexed-db',
    description:
      'Persist a value in IndexedDB by database, store, and key. Returns the stored value plus async set/remove helpers and loading state.',
    category: 'Storage',
    icon: '🗄️',
    code: `import { useIndexedDB } from 'kalki-ui-hooks';

function DraftEditor() {
  const { value, set, loading, error } = useIndexedDB<string>(
    'app',
    'drafts',
    'article',
    ''
  );

  if (loading) return <p>Loading…</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <textarea
      value={value ?? ''}
      onChange={(event) => {
        void set(event.target.value);
      }}
    />
  );
}`,
    usage:
      'useIndexedDB opens (or creates) dbName / storeName and reads key. Inline initialValue objects do not retrigger reads. While the first read is in progress, loading is true. If the record is missing, value falls back to initialValue. set(next) writes with put and waits for the readwrite transaction to commit before resolving. remove() deletes the record and sets value to undefined. Both mutators are async and rethrow after storing the error. SSR-safe: sets an error and loading=false when indexedDB is missing.',
    examples: [
      {
        title: 'Offline draft',
        description: 'Keep a large string in IndexedDB instead of localStorage.',
        code: `const { value, set, loading } = useIndexedDB<string>(
  'app',
  'drafts',
  'article',
  ''
);`,
      },
      {
        title: 'Typed objects',
        description: 'Store a structured record under a key.',
        code: `type Settings = { density: 'comfortable' | 'compact' };

const { value, set, remove } = useIndexedDB<Settings>(
  'app',
  'settings',
  'editor',
  { density: 'comfortable' }
);`,
      },
    ],
    api: {
      parameters: [
        { name: 'dbName', type: 'string', description: 'IndexedDB database name.', required: true },
        { name: 'storeName', type: 'string', description: 'Object store name. Created if missing.', required: true },
        { name: 'key', type: 'IDBValidKey', description: 'Record key inside the store.', required: true },
        {
          name: 'initialValue',
          type: 'T',
          description: 'Fallback when no record exists yet.',
          required: false,
        },
      ],
      returns: [
        {
          name: 'value',
          type: 'T | undefined',
          description: 'Stored value, or undefined while loading / after remove.',
        },
        { name: 'set', type: '(value: T) => Promise<void>', description: 'Persist a new value for the key.' },
        { name: 'remove', type: '() => Promise<void>', description: 'Delete the stored value.' },
        { name: 'loading', type: 'boolean', description: 'True while the initial read is in progress.' },
        { name: 'error', type: 'Error | null', description: 'Last read or write error.' },
      ],
    },
    features: [
      'Creates the object store if needed',
      'Async set and remove',
      'Loading and error state',
      'Better than localStorage for large data',
    ],
    tags: ['indexeddb', 'offline', 'storage', 'persistence'],
  },
  {
    name: 'useHistoryState',
    path: 'use-history-state',
    description:
      'Sync React state with the browser history stack so Back and Forward restore it. Supports push and replace.',
    category: 'Storage',
    icon: '⏮️',
    code: `import { useHistoryState } from 'kalki-ui-hooks';

function Wizard() {
  const { state: step, setState: setStep, replaceState } = useHistoryState(0, 'wizard-step');

  return (
    <div>
      <p>Step {step + 1}</p>
      <button onClick={() => setStep(step + 1)}>Next</button>
      <button onClick={() => replaceState(0)}>Restart without a history entry</button>
    </div>
  );
}`,
    usage:
      'useHistoryState stores the value on history.state under key (default `"kalki-ui-hooks"`). setState pushes a new history entry; replaceState updates the current entry. History mutations execute outside the React state updater so React StrictMode never pushes duplicate entries. Both accept a value or an updater function like useState. A popstate listener restores the value when navigating Back or Forward. Use a unique key when multiple hooks share history.state.',
    examples: [
      {
        title: 'Multi-step wizard',
        description: 'Let Back return to the previous step.',
        code: `const { state: step, setState: setStep } = useHistoryState(0, 'wizard-step');
setStep(step + 1);`,
      },
      {
        title: 'Replace instead of push',
        description: 'Update the current entry so Back skips this change.',
        code: `const { replaceState } = useHistoryState({ tab: 'overview' }, 'page');
replaceState({ tab: 'settings' });`,
      },
      {
        title: 'Updater function',
        description: 'Derive the next value from the previous one.',
        code: `const { setState } = useHistoryState(0, 'page');
setState((page) => page + 1);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'initialState',
          type: 'T',
          description: 'Value used when history has no matching entry.',
          required: true,
        },
        {
          name: 'key',
          type: 'string',
          description: 'Key stored on history.state to avoid collisions.',
          required: false,
          default: '"kalki-ui-hooks"',
        },
      ],
      returns: [
        { name: 'state', type: 'T', description: 'Current history-backed state.' },
        {
          name: 'setState',
          type: '(value: T | ((prev: T) => T)) => void',
          description: 'Push a new history entry.',
        },
        {
          name: 'replaceState',
          type: '(value: T | ((prev: T) => T)) => void',
          description: 'Replace the current history entry.',
        },
      ],
    },
    features: [
      'Back and Forward restore state',
      'Push or replace history entries',
      'useState-style updater functions',
      'Custom key to avoid collisions',
    ],
    tags: ['history', 'navigation', 'wizard', 'popstate'],
  },
];
