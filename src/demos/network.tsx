import { useState } from 'react';
import { Button } from 'kalki-ui';
import { useAsync, useFetch, useOnlineStatus, useQuery, useSWR, useWebSocket } from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, demoInputClassName } from './ui';

const USER_URL = 'https://jsonplaceholder.typicode.com/users/1';

type User = { name: string; email: string };

const fetchUser = async (url: string): Promise<User> => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Status ${response.status}`);
  return response.json();
};

export function UseFetchDemo() {
  const { data, loading, error, refetch } = useFetch<User>(USER_URL);

  return (
    <DemoStack>
      <DemoValue label="loading" value={loading ? 'true' : 'false'} />
      <DemoValue label="name" value={data?.name ?? '—'} />
      <DemoValue label="email" value={data?.email ?? '—'} />
      {error ? <DemoHint>{error.message}</DemoHint> : null}
      <Button size="sm" variant="outline" onClick={refetch} disabled={loading}>
        Refetch
      </Button>
    </DemoStack>
  );
}

export function UseAsyncDemo() {
  const { execute, loading, status, value, error } = useAsync(async (name: string) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    if (!name.trim()) throw new Error('Name is required');
    return `Saved ${name}`;
  });
  const [name, setName] = useState('Ada');

  return (
    <DemoStack>
      <input className={demoInputClassName} value={name} onChange={(event) => setName(event.target.value)} />
      <DemoValue label="status" value={status} />
      <DemoValue label="result" value={value ?? error?.message ?? '—'} />
      <Button size="sm" disabled={loading} onClick={() => void execute(name)}>
        {loading ? 'Saving…' : 'Save'}
      </Button>
    </DemoStack>
  );
}

export function UseSWRDemo() {
  const { data, isLoading, isValidating, error, mutate } = useSWR<User>(USER_URL, fetchUser);

  return (
    <DemoStack>
      <DemoValue label="isLoading" value={isLoading ? 'true' : 'false'} />
      <DemoValue label="isValidating" value={isValidating ? 'true' : 'false'} />
      <DemoValue label="name" value={data?.name ?? '—'} />
      {error ? <DemoHint>{error.message}</DemoHint> : null}
      <Button size="sm" variant="outline" onClick={() => void mutate()} disabled={isValidating}>
        Revalidate
      </Button>
    </DemoStack>
  );
}

export function UseQueryDemo() {
  const { data, isLoading, isFetching, error, refetch } = useQuery<User>('demo-user', () => fetchUser(USER_URL), {
    staleTime: 10_000,
  });

  return (
    <DemoStack>
      <DemoValue label="isLoading" value={isLoading ? 'true' : 'false'} />
      <DemoValue label="isFetching" value={isFetching ? 'true' : 'false'} />
      <DemoValue label="name" value={data?.name ?? '—'} />
      {error ? <DemoHint>{error.message}</DemoHint> : null}
      <Button size="sm" variant="outline" onClick={() => void refetch()} disabled={isFetching}>
        Refetch
      </Button>
      <DemoHint>Cached for 10 seconds via staleTime.</DemoHint>
    </DemoStack>
  );
}

const readyLabels = ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'];

export function UseWebSocketDemo() {
  const [url, setUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('hello');
  const { lastMessage, send, readyState, close } = useWebSocket(url);

  return (
    <DemoStack>
      <DemoValue label="readyState" value={readyLabels[readyState] ?? String(readyState)} />
      <DemoValue label="last message" value={typeof lastMessage?.data === 'string' ? lastMessage.data : '—'} />
      <DemoRow>
        {url ? (
          <Button size="sm" variant="outline" onClick={close}>
            Disconnect
          </Button>
        ) : (
          <Button size="sm" onClick={() => setUrl('wss://echo.websocket.events')}>
            Connect to echo
          </Button>
        )}
      </DemoRow>
      <DemoRow>
        <input className={demoInputClassName} value={message} onChange={(event) => setMessage(event.target.value)} />
        <Button size="sm" variant="outline" onClick={() => send(message)} disabled={readyState !== 1}>
          Send
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseOnlineStatusDemo() {
  const isOnline = useOnlineStatus();

  return (
    <DemoStack>
      <DemoValue label="navigator.onLine" value={isOnline ? 'online' : 'offline'} />
      <DemoHint>Toggle the browser offline mode in DevTools to see this change.</DemoHint>
    </DemoStack>
  );
}
