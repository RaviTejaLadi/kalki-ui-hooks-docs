export const demoSource: Record<string, string> = {
  'use-toggle': `import { useToggle } from 'kalki-ui-hooks';

function Example() {
  const { value, toggle, setTrue, setFalse } = useToggle(false);

  return (
    <div>
      <p>{value ? 'true' : 'false'}</p>
      <button onClick={toggle}>Toggle</button>
      <button onClick={setTrue}>Set true</button>
      <button onClick={setFalse}>Set false</button>
    </div>
  );
}`,
  'use-counter': `import { useCounter } from 'kalki-ui-hooks';

function Example() {
  const { count, increment, decrement, reset, set } = useCounter(0, {
    min: 0,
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
  'use-array': `import { useState } from 'react';
import { useArray } from 'kalki-ui-hooks';

function Example() {
  const { array, push, remove, clear } = useArray<string>(['Learn React']);
  const [text, setText] = useState('');

  return (
    <div>
      <input value={text} onChange={(event) => setText(event.target.value)} />
      <button
        onClick={() => {
          if (!text.trim()) return;
          push(text.trim());
          setText('');
        }}
      >
        Push
      </button>
      <button onClick={clear}>Clear</button>
      <ul>
        {array.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => remove(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  'use-map': `import { useMap } from 'kalki-ui-hooks';

function Example() {
  const { get, set, delete: remove, size, reset } = useMap<string, string>([
    ['theme', 'dark'],
    ['language', 'en'],
  ]);

  return (
    <div>
      <p>size: {size}</p>
      <p>theme: {get('theme')}</p>
      <p>language: {get('language')}</p>
      <button onClick={() => set('theme', get('theme') === 'dark' ? 'light' : 'dark')}>
        Toggle theme
      </button>
      <button onClick={() => remove('language')}>Delete language</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  'use-set': `import { useSet } from 'kalki-ui-hooks';

function Example() {
  const tags = ['react', 'typescript', 'hooks', 'vite'];
  const { has, toggle, toArray, clear } = useSet<string>(['react']);

  return (
    <div>
      {tags.map((tag) => (
        <button key={tag} onClick={() => toggle(tag)}>
          {tag} {has(tag) ? '✓' : ''}
        </button>
      ))}
      <p>{toArray().join(', ') || 'none'}</p>
      <button onClick={clear}>Clear</button>
    </div>
  );
}`,
  'use-previous': `import { useState } from 'react';
import { usePrevious } from 'kalki-ui-hooks';

function Example() {
  const [count, setCount] = useState(0);
  const previous = usePrevious(count);

  return (
    <div>
      <p>current: {count}</p>
      <p>previous: {previous ?? 'undefined'}</p>
      <button onClick={() => setCount((value) => value + 1)}>Increment</button>
    </div>
  );
}`,
  'use-local-storage': `import { useLocalStorage } from 'kalki-ui-hooks';

function Example() {
  const [name, setName] = useLocalStorage('demo-username', 'Guest');

  return (
    <div>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Your name"
      />
      <p>stored: {name}</p>
    </div>
  );
}`,
  'use-session-storage': `import { useSessionStorage } from 'kalki-ui-hooks';

function Example() {
  const [draft, setDraft] = useSessionStorage('demo-draft', '');

  return (
    <input
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      placeholder="Tab-only draft"
    />
  );
}`,
  'use-is-mounted': `import { useState } from 'react';
import { useIsMounted } from 'kalki-ui-hooks';

function Example() {
  const isMounted = useIsMounted();
  const [status, setStatus] = useState('idle');

  const load = async () => {
    setStatus('pending');
    await new Promise((resolve) => setTimeout(resolve, 800));
    if (isMounted()) setStatus('done');
  };

  return (
    <button onClick={() => void load()} disabled={status === 'pending'}>
      {status === 'pending' ? 'Loading…' : 'Run delayed update'}
    </button>
  );
}`,
  'use-update-effect': `import { useState } from 'react';
import { useUpdateEffect } from 'kalki-ui-hooks';

function Example() {
  const [count, setCount] = useState(0);
  const [log, setLog] = useState('skipped first render');

  useUpdateEffect(() => {
    setLog(\`updated at count \${count}\`);
  }, [count]);

  return (
    <div>
      <p>{log}</p>
      <button onClick={() => setCount((value) => value + 1)}>Increment</button>
    </div>
  );
}`,
  'use-mount': `import { useState } from 'react';
import { useMount } from 'kalki-ui-hooks';

function Example() {
  const [mountedAt, setMountedAt] = useState('waiting…');

  useMount(() => {
    setMountedAt(new Date().toLocaleTimeString());
  });

  return <p>mounted at {mountedAt}</p>;
}`,
  'use-unmount': `import { useState } from 'react';
import { useUnmount } from 'kalki-ui-hooks';

function Child({ onUnmount }: { onUnmount: () => void }) {
  useUnmount(onUnmount);
  return <p>Child is mounted</p>;
}

function Example() {
  const [open, setOpen] = useState(true);
  const [log, setLog] = useState('—');

  return (
    <div>
      {open ? <Child onUnmount={() => setLog(new Date().toLocaleTimeString())} /> : null}
      <p>last unmount: {log}</p>
      <button onClick={() => setOpen((value) => !value)}>
        {open ? 'Unmount child' : 'Mount child'}
      </button>
    </div>
  );
}`,
  'use-deep-compare-effect': `import { useState } from 'react';
import { useDeepCompareEffect, useRenderCount } from 'kalki-ui-hooks';

function Example() {
  const [query, setQuery] = useState('hooks');
  const [, setNoise] = useState(0);
  const [runs, setRuns] = useState(0);
  const renderCount = useRenderCount();
  const filters = { query };

  useDeepCompareEffect(() => {
    setRuns((value) => value + 1);
  }, [filters]);

  return (
    <div>
      <p>effect runs: {runs}</p>
      <p>renders: {renderCount}</p>
      <button onClick={() => setNoise((value) => value + 1)}>Re-render (same filters)</button>
      <button onClick={() => setQuery((value) => \`\${value}!\`)}>Change filters</button>
    </div>
  );
}`,
  'use-is-first-render': `import { useState } from 'react';
import { useIsFirstRender } from 'kalki-ui-hooks';

function Example() {
  const isFirst = useIsFirstRender();
  const [, setTick] = useState(0);

  return (
    <div>
      <p>isFirstRender: {isFirst ? 'true' : 'false'}</p>
      <button onClick={() => setTick((value) => value + 1)}>Re-render</button>
    </div>
  );
}`,
  'use-render-count': `import { useState } from 'react';
import { useRenderCount } from 'kalki-ui-hooks';

function Example() {
  const renderCount = useRenderCount();
  const [n, setN] = useState(0);

  return (
    <div>
      <p>renders: {renderCount}</p>
      <button onClick={() => setN((value) => value + 1)}>Update state</button>
    </div>
  );
}`,
  'use-latest': `import { useCallback, useState } from 'react';
import { useLatest } from 'kalki-ui-hooks';

function Example() {
  const [count, setCount] = useState(0);
  const latest = useLatest(count);
  const [snapshot, setSnapshot] = useState<number | null>(null);

  const capture = useCallback(() => {
    setSnapshot(latest.current);
  }, [latest]);

  return (
    <div>
      <p>count: {count}</p>
      <p>captured: {snapshot ?? '—'}</p>
      <button onClick={() => setCount((value) => value + 1)}>Increment</button>
      <button onClick={capture}>Read latest.current</button>
    </div>
  );
}`,
  'use-timeout': `import { useState } from 'react';
import { useTimeout } from 'kalki-ui-hooks';

function Example() {
  const [visible, setVisible] = useState(true);
  const { reset, clear } = useTimeout(() => setVisible(false), visible ? 3000 : null);

  return (
    <div>
      <p>{visible ? 'visible' : 'hidden'}</p>
      <button
        onClick={() => {
          setVisible(true);
          reset();
        }}
      >
        Show again
      </button>
      <button onClick={clear}>Keep open</button>
    </div>
  );
}`,
  'use-interval': `import { useState } from 'react';
import { useInterval } from 'kalki-ui-hooks';

function Example() {
  const [ticks, setTicks] = useState(0);
  const [running, setRunning] = useState(true);
  useInterval(() => setTicks((value) => value + 1), running ? 1000 : null);

  return (
    <div>
      <p>ticks: {ticks}</p>
      <button onClick={() => setRunning((value) => !value)}>
        {running ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
}`,
  'use-countdown': `import { useCountdown } from 'kalki-ui-hooks';

function Example() {
  const { count, isRunning, start, pause, reset } = useCountdown({ countStart: 10 });

  return (
    <div>
      <p>{count} {isRunning ? 'running' : 'paused'}</p>
      <button onClick={start} disabled={isRunning}>Start</button>
      <button onClick={pause}>Pause</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  'use-cookie': `import { useCookie } from 'kalki-ui-hooks';

function Example() {
  const { value, set, remove } = useCookie('demo-theme', 'light', { days: 7 });

  return (
    <div>
      <p>{value}</p>
      <button onClick={() => set('light')}>Light</button>
      <button onClick={() => set('dark')}>Dark</button>
      <button onClick={remove}>Remove</button>
    </div>
  );
}`,
  'use-indexed-db': `import { useIndexedDB } from 'kalki-ui-hooks';

function Example() {
  const { value, set, remove, loading } = useIndexedDB<string>(
    'app',
    'drafts',
    'article',
    ''
  );

  if (loading) return <p>Loading…</p>;

  return (
    <div>
      <textarea value={value ?? ''} onChange={(event) => void set(event.target.value)} />
      <button onClick={() => void remove()}>Delete</button>
    </div>
  );
}`,
  'use-history-state': `import { useHistoryState } from 'kalki-ui-hooks';

function Example() {
  const { state: step, setState, replaceState } = useHistoryState(0, 'wizard-step');

  return (
    <div>
      <p>Step {step + 1}</p>
      <button onClick={() => setState(step + 1)}>Next (push)</button>
      <button onClick={() => replaceState(0)}>Restart (replace)</button>
    </div>
  );
}`,
  'use-media-query': `import { useMediaQuery } from 'kalki-ui-hooks';

function Example() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  return <p>{isDesktop ? 'Desktop layout' : 'Mobile layout'}</p>;
}`,
  'use-window-size': `import { useWindowSize } from 'kalki-ui-hooks';

function Example() {
  const { width, height } = useWindowSize();
  return <p>{width} × {height}</p>;
}`,
  'use-breakpoint': `import { useBreakpoint } from 'kalki-ui-hooks';

function Example() {
  const { breakpoint, isMobile, width } = useBreakpoint();
  return <p>{isMobile ? 'Mobile' : breakpoint} ({width}px)</p>;
}`,
  'use-orientation': `import { useOrientation } from 'kalki-ui-hooks';

function Example() {
  const { type, angle, isPortrait } = useOrientation();
  return <p>{type} {angle}° {isPortrait ? 'portrait' : 'landscape'}</p>;
}`,
  'use-debounce': `import { useState } from 'react';
import { useDebounce } from 'kalki-ui-hooks';

function Example() {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 400);

  return (
    <div>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <p>immediate: {query}</p>
      <p>debounced: {debounced}</p>
    </div>
  );
}`,
  'use-throttle': `import { useState } from 'react';
import { useThrottle } from 'kalki-ui-hooks';

function Example() {
  const [clicks, setClicks] = useState(0);
  const throttled = useThrottle(clicks, 1000);

  return (
    <div>
      <p>clicks: {clicks}</p>
      <p>throttled: {throttled}</p>
      <button onClick={() => setClicks((value) => value + 1)}>Click rapidly</button>
    </div>
  );
}`,
  'use-why-did-you-update': `import { useState } from 'react';
import { useWhyDidYouUpdate } from 'kalki-ui-hooks';

function Inner({ label, count }: { label: string; count: number }) {
  useWhyDidYouUpdate('Inner', { label, count });
  return <p>{label} {count}</p>;
}

function Example() {
  const [label, setLabel] = useState('demo');
  const [count, setCount] = useState(0);

  return (
    <div>
      <Inner label={label} count={count} />
      <button onClick={() => setCount((value) => value + 1)}>Change count</button>
      <button onClick={() => setLabel((value) => \`\${value}!\`)}>Change label</button>
    </div>
  );
}`,
  'use-memo-one': `import { useRef, useState } from 'react';
import { useMemoOne, useRenderCount } from 'kalki-ui-hooks';

function Example() {
  const [seed, setSeed] = useState(3);
  const [, setNoise] = useState(0);
  const computeCount = useRef(0);
  const renderCount = useRenderCount();

  const doubled = useMemoOne(() => {
    computeCount.current += 1;
    return seed * 2;
  }, [seed]);

  return (
    <div>
      <p>memoized: {doubled}</p>
      <p>factory runs: {computeCount.current}</p>
      <p>renders: {renderCount}</p>
      <button onClick={() => setSeed((value) => value + 1)}>Change seed</button>
      <button onClick={() => setNoise((value) => value + 1)}>Re-render only</button>
    </div>
  );
}`,
  'use-fetch': `import { useFetch } from 'kalki-ui-hooks';

type User = { name: string; email: string };

function Example() {
  const { data, loading, error, refetch } = useFetch<User>(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  if (loading) return <p>Loading…</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <p>{data?.name}</p>
      <button onClick={refetch}>Refetch</button>
    </div>
  );
}`,
  'use-async': `import { useState } from 'react';
import { useAsync } from 'kalki-ui-hooks';

function Example() {
  const [name, setName] = useState('Ada');
  const { execute, loading, status, value, error } = useAsync(async (value: string) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return \`Saved \${value}\`;
  });

  return (
    <div>
      <input value={name} onChange={(event) => setName(event.target.value)} />
      <p>{status}: {value ?? error?.message}</p>
      <button disabled={loading} onClick={() => void execute(name)}>
        {loading ? 'Saving…' : 'Save'}
      </button>
    </div>
  );
}`,
  'use-swr': `import { useSWR } from 'kalki-ui-hooks';

function Example() {
  const { data, isLoading, mutate } = useSWR('/api/me', (url) =>
    fetch(url).then((response) => response.json())
  );

  if (isLoading) return <p>Loading…</p>;

  return (
    <div>
      <p>{data?.name}</p>
      <button onClick={() => void mutate()}>Revalidate</button>
    </div>
  );
}`,
  'use-query': `import { useQuery } from 'kalki-ui-hooks';

function Example() {
  const { data, isLoading, refetch } = useQuery('user', () =>
    fetch('https://jsonplaceholder.typicode.com/users/1').then((response) => response.json()),
    { staleTime: 10_000 }
  );

  if (isLoading) return <p>Loading…</p>;

  return (
    <div>
      <p>{data?.name}</p>
      <button onClick={() => void refetch()}>Refetch</button>
    </div>
  );
}`,
  'use-web-socket': `import { useState } from 'react';
import { useWebSocket } from 'kalki-ui-hooks';

function Example() {
  const [url, setUrl] = useState<string | null>(null);
  const { lastMessage, send, readyState, close } = useWebSocket(url);

  return (
    <div>
      <p>readyState: {readyState}</p>
      <p>{typeof lastMessage?.data === 'string' ? lastMessage.data : ''}</p>
      {url ? (
        <button onClick={close}>Disconnect</button>
      ) : (
        <button onClick={() => setUrl('wss://echo.websocket.events')}>Connect</button>
      )}
      <button onClick={() => send('hello')} disabled={readyState !== 1}>
        Send
      </button>
    </div>
  );
}`,
  'use-online-status': `import { useOnlineStatus } from 'kalki-ui-hooks';

function Example() {
  const isOnline = useOnlineStatus();
  return <p>{isOnline ? 'online' : 'offline'}</p>;
}`,
  'use-form': `import { useForm } from 'kalki-ui-hooks';

function Example() {
  const { values, handleChange, handleSubmit, isSubmitting, reset } = useForm(
    { email: '' },
    async () => {
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
  );

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={values.email} onChange={handleChange} />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Submit'}
      </button>
      <button type="button" onClick={reset}>Reset</button>
    </form>
  );
}`,
  'use-input': `import { useInput } from 'kalki-ui-hooks';

function Example() {
  const { bind, reset, value } = useInput('');

  return (
    <div>
      <input {...bind} placeholder="Name" />
      <p>{value}</p>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  'use-form-validation': `import { useForm, useFormValidation } from 'kalki-ui-hooks';

function Example() {
  const { values, handleChange } = useForm({ email: '' });
  const { errors, validateForm } = useFormValidation(values, (vals) => ({
    email: String(vals.email).includes('@') ? undefined : 'Enter a valid email',
  }));

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        validateForm();
      }}
    >
      <input name="email" value={values.email} onChange={handleChange} />
      {errors.email && <p>{errors.email}</p>}
      <button type="submit">Validate</button>
    </form>
  );
}`,
  'use-clipboard': `import { useClipboard } from 'kalki-ui-hooks';

function Example() {
  const { copy, copied } = useClipboard();

  return (
    <button onClick={() => void copy('https://kalki-ui.vercel.app/')}>
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}`,
  'use-click-outside': `import { useRef, useState } from 'react';
import { useClickOutside } from 'kalki-ui-hooks';

function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button onClick={() => setOpen((value) => !value)}>Menu</button>
      {open && <div>Click outside to close</div>}
    </div>
  );
}`,
  'use-event-listener': `import { useState } from 'react';
import { useEventListener } from 'kalki-ui-hooks';

function Example() {
  const [key, setKey] = useState('—');
  useEventListener('keydown', (event) => setKey(event.key));
  return <p>last key: {key}</p>;
}`,
  'use-key-press': `import { useKeyPress } from 'kalki-ui-hooks';

function Example() {
  const enter = useKeyPress('Enter');
  return <p>Enter is {enter ? 'down' : 'up'}</p>;
}`,
  'use-hover': `import { useHover } from 'kalki-ui-hooks';

function Example() {
  const { ref, hovered } = useHover<HTMLDivElement>();
  return <div ref={ref}>{hovered ? 'Hovered' : 'Hover this box'}</div>;
}`,
  'use-focus': `import { useFocus } from 'kalki-ui-hooks';

function Example() {
  const { ref, focused, focus, blur } = useFocus<HTMLInputElement>();

  return (
    <div>
      <input ref={ref} />
      <p>{focused ? 'focused' : 'blurred'}</p>
      <button onClick={focus}>Focus</button>
      <button onClick={blur}>Blur</button>
    </div>
  );
}`,
  'use-long-press': `import { useState } from 'react';
import { useLongPress } from 'kalki-ui-hooks';

function Example() {
  const [status, setStatus] = useState('idle');
  const handlers = useLongPress(() => setStatus('fired'), { delay: 600 });

  return (
    <button type="button" {...handlers}>
      {status === 'fired' ? 'Fired' : 'Hold for 600ms'}
    </button>
  );
}`,
  'use-drag': `import { useDrag } from 'kalki-ui-hooks';

function Example() {
  const { ref, isDragging, position, reset } = useDrag<HTMLDivElement>();

  return (
    <div>
      <div
        ref={ref}
        style={{ transform: \`translate(\${position.x}px, \${position.y}px)\` }}
      >
        {isDragging ? 'Dragging' : 'Drag me'}
      </div>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  'use-intersection-observer': `import { useIntersectionObserver } from 'kalki-ui-hooks';

function Example() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.5,
  });

  return (
    <div style={{ height: 128, overflow: 'auto' }}>
      <div style={{ height: 160 }} />
      <div ref={ref}>{isIntersecting ? 'In view' : 'Scroll to me'}</div>
    </div>
  );
}`,
  'use-resize-observer': `import { useResizeObserver } from 'kalki-ui-hooks';

function Example() {
  const { ref, width, height } = useResizeObserver<HTMLDivElement>();
  return <div ref={ref}>{Math.round(width)} × {Math.round(height)}</div>;
}`,
  'use-mutation-observer': `import { useState } from 'react';
import { useMutationObserver } from 'kalki-ui-hooks';

function Example() {
  const [count, setCount] = useState(0);
  const { ref } = useMutationObserver((mutations) => {
    console.log(mutations.length);
  });

  return (
    <div>
      <div ref={ref}>Child count: {count}</div>
      <button onClick={() => setCount((value) => value + 1)}>Mutate</button>
    </div>
  );
}`,
  'use-geolocation': `import { useGeolocation } from 'kalki-ui-hooks';

function Example() {
  const { latitude, longitude, loading, error } = useGeolocation();

  if (loading) return <p>Locating…</p>;
  if (error) return <p>{error.message}</p>;
  return <p>{latitude}, {longitude}</p>;
}`,
  'use-battery': `import { useBattery } from 'kalki-ui-hooks';

function Example() {
  const { supported, level, charging } = useBattery();
  if (!supported || level == null) return <p>Battery API unavailable</p>;
  return <p>{Math.round(level * 100)}% {charging ? 'charging' : ''}</p>;
}`,
  'use-permission': `import { usePermission } from 'kalki-ui-hooks';

function Example() {
  const { state, query } = usePermission('notifications');
  return (
    <div>
      <p>{state}</p>
      <button onClick={() => void query()}>Recheck</button>
    </div>
  );
}`,
  'use-page-visibility': `import { usePageVisibility } from 'kalki-ui-hooks';

function Example() {
  const visible = usePageVisibility();
  return <p>{visible ? 'visible' : 'hidden'}</p>;
}`,
  'use-idle': `import { useIdle } from 'kalki-ui-hooks';

function Example() {
  const idle = useIdle(4000);
  return <p>{idle ? 'idle' : 'active'}</p>;
}`,
  'use-fullscreen': `import { useFullscreen } from 'kalki-ui-hooks';

function Example() {
  const { ref, isFullscreen, toggle } = useFullscreen<HTMLDivElement>();

  return (
    <div ref={ref}>
      <button onClick={() => void toggle()}>
        {isFullscreen ? 'Exit' : 'Enter fullscreen'}
      </button>
    </div>
  );
}`,
  'use-notification': `import { useNotification } from 'kalki-ui-hooks';

function Example() {
  const { permission, requestPermission, notify } = useNotification();

  return (
    <div>
      <p>{permission}</p>
      <button onClick={() => void requestPermission()}>Request permission</button>
      <button onClick={() => notify('Hello', { body: 'Live demo' })}>
        Notify
      </button>
    </div>
  );
}`,
  'use-share': `import { useShare } from 'kalki-ui-hooks';

function Example() {
  const { isSupported, share } = useShare();
  if (!isSupported) return null;

  return (
    <button onClick={() => void share({ title: 'Kalki UI Hooks', url: location.href })}>
      Share
    </button>
  );
}`,
  'use-animation': `import { useAnimation } from 'kalki-ui-hooks';

function Example() {
  const { progress, isPlaying, play, pause, reset } = useAnimation({ duration: 1200 });

  return (
    <div>
      <div style={{ width: \`\${progress * 100}%\`, height: 8, background: 'currentColor' }} />
      <button onClick={isPlaying ? pause : play}>{isPlaying ? 'Pause' : 'Play'}</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
  'use-spring': `import { useState } from 'react';
import { useSpring } from 'kalki-ui-hooks';

function Example() {
  const [target, setTarget] = useState(0);
  const value = useSpring(target);

  return (
    <div>
      <p>{value.toFixed(1)}</p>
      <button onClick={() => setTarget(0)}>0</button>
      <button onClick={() => setTarget(100)}>100</button>
    </div>
  );
}`,
  'use-logger': `import { useState } from 'react';
import { useLogger } from 'kalki-ui-hooks';

function Example() {
  const [count, setCount] = useState(0);
  useLogger('Example', { count });

  return <button onClick={() => setCount((value) => value + 1)}>{count}</button>;
}`,
  'use-trace': `import { useState } from 'react';
import { useTrace } from 'kalki-ui-hooks';

function Example() {
  const [count, setCount] = useState(0);
  useTrace(count, 'count');

  return <button onClick={() => setCount((value) => value + 1)}>{count}</button>;
}`,
};
