import type { HookData } from '@/types/HookData';

export const networkHooks: HookData[] = [
  {
    name: 'useFetch',
    path: 'use-fetch',
    description: 'Fetch JSON from a URL with loading, error, and refetch. Pass null as the URL to skip the request.',
    category: 'Network',
    icon: '🌐',
    code: `import { useFetch } from 'kalki-ui-hooks';

type User = { id: string; name: string };

function Users() {
  const { data, loading, error, refetch } = useFetch<User[]>('/api/users');

  if (loading) return <p>Loading…</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <button onClick={refetch}>Reload</button>
      <ul>
        {data?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}`,
    usage:
      'useFetch calls fetch(url, options), expects JSON, and throws if the response is not ok. In-flight requests are aborted when url changes or the component unmounts. refetch() bumps an internal token so the same URL is requested again. Pass null to disable fetching (useful while you wait for an id). Options are read from a ref, so a new object literal each render does not retrigger the request — url and refetch do.',
    examples: [
      {
        title: 'Typed JSON',
        description: 'Supply a generic for the parsed body and handle loading/errors.',
        code: `function UserDirectory() {
  const { data, loading, error } = useFetch<User[]>('/api/users');

  if (loading) return <p>Loading users…</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <ul>{data?.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
      },
      {
        title: 'Skip until ready',
        description: 'Pass null to avoid firing a request before an id exists.',
        code: `function UserDetail({ userId }: { userId: string | null }) {
  const { data, loading } = useFetch<User>(userId ? \`/api/users/\${userId}\` : null);

  if (!userId) return <p>Select a user</p>;
  return loading ? <p>Loading…</p> : <p>{data?.name}</p>;
}`,
      },
      {
        title: 'Custom method and headers',
        description: 'Forward RequestInit such as method and headers.',
        code: `const { data } = useFetch<Order>('/api/orders/1', {
  headers: { Accept: 'application/json' },
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'url',
          type: 'string | null',
          description: 'Request URL. Pass null to skip fetching.',
          required: true,
        },
        {
          name: 'options',
          type: 'RequestInit',
          description: 'Fetch options (method, headers, body, etc.).',
          required: false,
        },
      ],
      returns: [
        { name: 'data', type: 'T | null', description: 'Parsed JSON body, or null before success.' },
        { name: 'error', type: 'Error | null', description: 'Fetch or HTTP error.' },
        { name: 'loading', type: 'boolean', description: 'True while a request is in flight.' },
        { name: 'refetch', type: '() => void', description: 'Re-run the request for the current URL.' },
      ],
    },
    features: [
      'JSON parsing and HTTP error handling',
      'AbortController on unmount and URL change',
      'refetch helper',
      'Disable with a null URL',
    ],
    tags: ['fetch', 'http', 'json', 'loading'],
  },
  {
    name: 'useAsync',
    path: 'use-async',
    description:
      'Track idle, pending, success, and error state for an async function. Call execute yourself, or run once on mount.',
    category: 'Network',
    icon: '⏳',
    code: `import { useAsync } from 'kalki-ui-hooks';

function SaveButton() {
  const { execute, loading, error, value } = useAsync(saveProfile);

  return (
    <div>
      <button disabled={loading} onClick={() => void execute({ name: 'Ada' })}>
        {loading ? 'Saving…' : 'Save'}
      </button>
      {error && <p>{error.message}</p>}
      {value && <p>Saved</p>}
    </div>
  );
}`,
    usage:
      'Pass any function that returns a Promise. execute(...args) runs it, sets status to pending, then success or error. Concurrent calls are guarded so older superseded promises and unmounted components never overwrite newer state. The latest function is always used without memoizing. Set immediate to true to run once on mount with no arguments. Failed calls set error and return undefined from execute.',
    examples: [
      {
        title: 'Button-triggered request',
        description: 'Disable the control while the promise is pending.',
        code: `const { execute, loading } = useAsync(saveProfile);`,
      },
      {
        title: 'Run on mount',
        description: 'Load data immediately with a zero-arg async function.',
        code: `const { value, loading, error } = useAsync(fetchProfile, true);`,
      },
      {
        title: 'Read status explicitly',
        description: 'Branch on idle, pending, success, or error.',
        code: `const { status, execute } = useAsync(sendInvite);
// status: 'idle' | 'pending' | 'success' | 'error'`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'asyncFunction',
          type: '(...args: Args) => Promise<T>',
          description: 'Function that returns a promise.',
          required: true,
        },
        {
          name: 'immediate',
          type: 'boolean',
          description: 'Run once on mount with no arguments.',
          required: false,
          default: 'false',
        },
      ],
      returns: [
        {
          name: 'execute',
          type: '(...args: Args) => Promise<T | undefined>',
          description: 'Invoke the async function.',
        },
        { name: 'status', type: '"idle" | "pending" | "success" | "error"', description: 'Current async status.' },
        { name: 'value', type: 'T | null', description: 'Resolved value.' },
        { name: 'error', type: 'Error | null', description: 'Rejected error.' },
        { name: 'loading', type: 'boolean', description: 'True while the promise is pending.' },
      ],
    },
    features: [
      'idle / pending / success / error',
      'Optional run-on-mount',
      'Always calls the latest function',
      'Typed execute arguments',
    ],
    tags: ['async', 'promise', 'loading', 'status'],
  },
  {
    name: 'useSWR',
    path: 'use-swr',
    description:
      'Stale-while-revalidate fetching with an in-memory cache, optional polling, focus revalidation, and mutate.',
    category: 'Network',
    icon: '🔄',
    code: `import { useSWR } from 'kalki-ui-hooks';

type Profile = { name: string };

function Profile() {
  const { data, isLoading, error, mutate } = useSWR<Profile>('/api/me', (url) =>
    fetch(url).then((res) => res.json())
  );

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <p>{data?.name}</p>
      <button onClick={() => void mutate()}>Refresh</button>
    </div>
  );
}`,
    usage:
      'Pass a cache key and a fetcher that receives that key. Cached data is shown immediately while a new request runs (stale-while-revalidate). Changing key resets stale state immediately and ignores late responses from the previous key. isLoading is true only until the first value exists; isValidating is true whenever a request is in flight. mutate(data?, shouldRevalidate?) writes the cache and optionally revalidates (default true). Pass null as the key to disable. refreshInterval polls; revalidateOnFocus defaults to true.',
    examples: [
      {
        title: 'Cached profile',
        description: 'Fetcher receives the key as its argument.',
        code: `const { data, isLoading } = useSWR('/api/me', (url) =>
  fetch(url).then((res) => res.json())
);`,
      },
      {
        title: 'Poll every 5 seconds',
        description: 'Keep a dashboard fresh in the background.',
        code: `const { data } = useSWR('metrics', fetchMetrics, {
  refreshInterval: 5000,
});`,
      },
      {
        title: 'Optimistic update',
        description: 'Write the cache, then revalidate.',
        code: `await mutate({ ...data, name: 'Ada' }, true);`,
      },
    ],
    api: {
      parameters: [
        { name: 'key', type: 'string | null', description: 'Cache key. Pass null to disable.', required: true },
        {
          name: 'fetcher',
          type: '(key: string) => Promise<T>',
          description: 'Function that loads data for the key.',
          required: true,
        },
        {
          name: 'options.refreshInterval',
          type: 'number',
          description: 'Polling interval in milliseconds.',
          required: false,
        },
        {
          name: 'options.revalidateOnFocus',
          type: 'boolean',
          description: 'Revalidate when the window regains focus.',
          required: false,
          default: 'true',
        },
        {
          name: 'options.fallbackData',
          type: 'T',
          description: 'Initial data used before the first fetch resolves.',
          required: false,
        },
      ],
      returns: [
        { name: 'data', type: 'T | undefined', description: 'Cached or fetched data.' },
        { name: 'error', type: 'Error | null', description: 'Last fetch error.' },
        { name: 'isLoading', type: 'boolean', description: 'True until the first successful load.' },
        { name: 'isValidating', type: 'boolean', description: 'True while a request is in flight.' },
        {
          name: 'mutate',
          type: '(data?: T, shouldRevalidate?: boolean) => Promise<void>',
          description: 'Update the cache and optionally revalidate.',
        },
      ],
    },
    features: [
      'In-memory cache shared by key',
      'Focus revalidation',
      'Optional polling',
      'mutate for optimistic updates',
    ],
    tags: ['swr', 'cache', 'revalidate', 'fetch'],
  },
  {
    name: 'useQuery',
    path: 'use-query',
    description:
      'Cached query with staleTime, optional polling, and an enabled flag. Fetcher takes no arguments; the key identifies the cache entry.',
    category: 'Network',
    icon: '🔍',
    code: `import { useQuery } from 'kalki-ui-hooks';

type Post = { id: string; title: string };

function Posts() {
  const { data, isLoading, refetch } = useQuery<Post[]>('posts', fetchPosts, {
    staleTime: 30_000,
  });

  if (isLoading) return <p>Loading…</p>;

  return (
    <button onClick={() => void refetch()}>
      {data?.length ?? 0} posts
    </button>
  );
}`,
    usage:
      'useQuery looks up key in the shared cache. If the cached entry is younger than staleTime, it is reused and no request is sent. Otherwise fetcher() runs. Changing key resets to the new key cache (or initialData) and ignores late responses from prior keys. enabled defaults to true; set it false to pause. refetchInterval polls. isLoading is true until the first result; isFetching is true during any request. Pass null as the key to disable. Unlike useSWR, the fetcher does not receive the key — close over what you need.',
    examples: [
      {
        title: 'Fresh for 30 seconds',
        description: 'Skip refetch if the cache is still fresh.',
        code: `const { data, isLoading } = useQuery('posts', fetchPosts, {
  staleTime: 30_000,
});`,
      },
      {
        title: 'Dependent query',
        description: 'Wait for an id before fetching and automatically reset on key change.',
        code: `function ProfileCard({ userId }: { userId?: string }) {
  const { data, isLoading } = useQuery(
    userId ? \`user:\${userId}\` : null,
    () => fetchUser(userId!),
    { enabled: Boolean(userId), staleTime: 60_000 }
  );

  if (!userId) return <p>Pick a profile</p>;
  if (isLoading) return <p>Loading profile…</p>;
  return <h3>{data?.name}</h3>;
}`,
      },
      {
        title: 'Polling',
        description: 'Refetch on an interval.',
        code: `const { data, isFetching } = useQuery('inbox', fetchInbox, {
  refetchInterval: 10_000,
});`,
      },
    ],
    api: {
      parameters: [
        { name: 'key', type: 'string | null', description: 'Cache key. Pass null to disable.', required: true },
        { name: 'fetcher', type: '() => Promise<T>', description: 'Function that loads the data.', required: true },
        {
          name: 'options.enabled',
          type: 'boolean',
          description: 'Skip fetching when false.',
          required: false,
          default: 'true',
        },
        {
          name: 'options.refetchInterval',
          type: 'number',
          description: 'Refetch on this interval in milliseconds.',
          required: false,
        },
        {
          name: 'options.staleTime',
          type: 'number',
          description: 'Treat cached data as fresh for this many milliseconds.',
          required: false,
          default: '0',
        },
        {
          name: 'options.initialData',
          type: 'T',
          description: 'Seed data before the first fetch.',
          required: false,
        },
      ],
      returns: [
        { name: 'data', type: 'T | undefined', description: 'Query result.' },
        { name: 'error', type: 'Error | null', description: 'Last error.' },
        { name: 'isLoading', type: 'boolean', description: 'True until the first result is available.' },
        { name: 'isFetching', type: 'boolean', description: 'True while fetching.' },
        { name: 'refetch', type: '() => Promise<void>', description: 'Manually refetch.' },
      ],
    },
    features: [
      'staleTime cache freshness',
      'enabled flag for dependent queries',
      'Optional polling',
      'Shared in-memory cache',
    ],
    tags: ['query', 'cache', 'staleTime', 'fetch'],
  },
  {
    name: 'useWebSocket',
    path: 'use-web-socket',
    description: 'WebSocket client with send, lastMessage, readyState, and close. Optional automatic reconnect.',
    category: 'Network',
    icon: '🔌',
    code: `import { useWebSocket } from 'kalki-ui-hooks';

function Chat() {
  const { lastMessage, send, readyState, close } = useWebSocket('wss://example.com/chat');

  return (
    <div>
      <p>State: {readyState}</p>
      <p>{typeof lastMessage?.data === 'string' ? lastMessage.data : ''}</p>
      <button onClick={() => send('hello')}>Send</button>
      <button onClick={close}>Disconnect</button>
    </div>
  );
}`,
    usage:
      'Pass a URL or null to stay disconnected. reconnect defaults to true with a 2000ms reconnectInterval. close() turns reconnect off and closes the socket. send() no-ops unless the socket is OPEN. lastMessage is the most recent MessageEvent. readyState mirrors the WebSocket constants (0 connecting, 1 open, 2 closing, 3 closed). Optional onMessage, onOpen, onClose, onError, and protocols (inline arrays are safely stabilized) are supported. Changing url reconnects cleanly without stale events from the previous socket.',
    examples: [
      {
        title: 'Live messages',
        description: 'Render the latest payload from the server.',
        code: `const { lastMessage, send } = useWebSocket('wss://example.com/chat');
send('hello');`,
      },
      {
        title: 'Disable reconnect',
        description: 'Do not reconnect after a close.',
        code: `const { close } = useWebSocket(url, { reconnect: false });`,
      },
      {
        title: 'Connect later',
        description: 'Pass null until you have a token or room id.',
        code: `const { send } = useWebSocket(roomId ? \`wss://ex.com/\${roomId}\` : null);`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'url',
          type: 'string | null',
          description: 'Socket URL, or null to stay disconnected.',
          required: true,
        },
        {
          name: 'options.onMessage',
          type: '(event: MessageEvent) => void',
          description: 'Called when a message is received.',
          required: false,
        },
        {
          name: 'options.onOpen',
          type: '(event: Event) => void',
          description: 'Called when the socket opens.',
          required: false,
        },
        {
          name: 'options.onClose',
          type: '(event: CloseEvent) => void',
          description: 'Called when the socket closes.',
          required: false,
        },
        {
          name: 'options.onError',
          type: '(event: Event) => void',
          description: 'Called when the socket errors.',
          required: false,
        },
        {
          name: 'options.reconnect',
          type: 'boolean',
          description: 'Reconnect after close.',
          required: false,
          default: 'true',
        },
        {
          name: 'options.reconnectInterval',
          type: 'number',
          description: 'Delay between reconnect attempts in milliseconds.',
          required: false,
          default: '2000',
        },
        {
          name: 'options.protocols',
          type: 'string | string[]',
          description: 'WebSocket subprotocols.',
          required: false,
        },
      ],
      returns: [
        {
          name: 'send',
          type: '(data: string | ArrayBufferLike | Blob | ArrayBufferView) => void',
          description: 'Send data when the socket is open.',
        },
        { name: 'lastMessage', type: 'MessageEvent | null', description: 'Most recent message event.' },
        { name: 'readyState', type: 'number', description: 'Current WebSocket readyState.' },
        { name: 'close', type: '() => void', description: 'Close without reconnecting.' },
      ],
    },
    features: [
      'Automatic reconnect',
      'send / lastMessage / readyState',
      'Disable with a null URL',
      'Lifecycle callbacks',
    ],
    tags: ['websocket', 'realtime', 'reconnect', 'chat'],
  },
  {
    name: 'useOnlineStatus',
    path: 'use-online-status',
    description: 'Subscribe to navigator.onLine and update when the browser fires online / offline events.',
    category: 'Network',
    icon: '📡',
    code: `import { useOnlineStatus } from 'kalki-ui-hooks';

function Banner() {
  const isOnline = useOnlineStatus();
  return isOnline ? null : <p>You are offline</p>;
}`,
    usage:
      'Returns true when the browser reports an online connection. This reflects navigator.onLine, not a guaranteed path to your API — a device can be "online" on a captive portal. Use it to pause mutations, show a banner, or skip polling. Defaults to true during SSR.',
    examples: [
      {
        title: 'Offline banner',
        description: 'Show a message when the browser goes offline.',
        code: `const isOnline = useOnlineStatus();
return isOnline ? children : <p>Reconnect to continue</p>;`,
      },
      {
        title: 'Pause a poller',
        description: 'Stop an interval while offline.',
        code: `const isOnline = useOnlineStatus();
useInterval(refresh, isOnline ? 5000 : null);`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        {
          name: 'isOnline',
          type: 'boolean',
          description: 'True when navigator.onLine is true.',
        },
      ],
    },
    features: ['Live online / offline events', 'SSR-safe default of true', 'No extra libraries'],
    tags: ['online', 'offline', 'network', 'navigator'],
  },
];
