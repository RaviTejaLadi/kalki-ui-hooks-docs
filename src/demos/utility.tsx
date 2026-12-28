import { useCallback, useState } from 'react';
import { Button, Text } from 'kalki-ui';
import {
  useDeepCompareEffect,
  useIsFirstRender,
  useIsMounted,
  useLatest,
  useMount,
  useRenderCount,
  useUnmount,
  useUpdateEffect,
} from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue } from './ui';

export function UseIsMountedDemo() {
  const isMounted = useIsMounted();
  const [status, setStatus] = useState('idle');

  const load = async () => {
    setStatus('pending');
    await new Promise((resolve) => setTimeout(resolve, 800));
    if (isMounted()) setStatus('done');
  };

  return (
    <DemoStack>
      <DemoValue label="status" value={status} />
      <Button size="sm" onClick={() => void load()} disabled={status === 'pending'}>
        {status === 'pending' ? 'Loading…' : 'Run delayed update'}
      </Button>
      <DemoHint>The setter only runs if this component is still mounted.</DemoHint>
    </DemoStack>
  );
}

export function UseUpdateEffectDemo() {
  const [count, setCount] = useState(0);
  const [log, setLog] = useState('skipped first render');

  useUpdateEffect(() => {
    setLog(`updated at count ${count}`);
  }, [count]);

  return (
    <DemoStack>
      <DemoValue label="count" value={count} />
      <DemoValue label="effect" value={log} />
      <Button size="sm" onClick={() => setCount((value) => value + 1)}>
        Increment
      </Button>
    </DemoStack>
  );
}

export function UseMountDemo() {
  const [mountedAt, setMountedAt] = useState<string>('waiting…');

  useMount(() => {
    setMountedAt(new Date().toLocaleTimeString());
  });

  return <DemoValue label="mounted at" value={mountedAt} />;
}

function UnmountChild({ onUnmount }: { onUnmount: () => void }) {
  useUnmount(onUnmount);
  return (
    <Text size="sm" className="rounded-md border border-border/70 bg-background px-3 py-2">
      Child is mounted
    </Text>
  );
}

export function UseUnmountDemo() {
  const [open, setOpen] = useState(true);
  const [log, setLog] = useState('—');

  return (
    <DemoStack>
      {open ? <UnmountChild onUnmount={() => setLog(new Date().toLocaleTimeString())} /> : null}
      <DemoValue label="last unmount" value={log} />
      <Button size="sm" variant="outline" onClick={() => setOpen((value) => !value)}>
        {open ? 'Unmount child' : 'Mount child'}
      </Button>
    </DemoStack>
  );
}

export function UseDeepCompareEffectDemo() {
  const [query, setQuery] = useState('hooks');
  const [, setNoise] = useState(0);
  const [runs, setRuns] = useState(0);
  const renderCount = useRenderCount();
  const filters = { query };

  useDeepCompareEffect(() => {
    setRuns((value) => value + 1);
  }, [filters]);

  return (
    <DemoStack>
      <DemoValue label="filters.query" value={query} />
      <DemoValue label="effect runs" value={runs} />
      <DemoValue label="renders" value={renderCount} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => setNoise((value) => value + 1)}>
          Re-render (same filters)
        </Button>
        <Button size="sm" variant="outline" onClick={() => setQuery((value) => `${value}!`)}>
          Change filters
        </Button>
      </DemoRow>
      <DemoHint>
        Re-render creates a new filters object with the same contents, so the effect should not run again.
      </DemoHint>
    </DemoStack>
  );
}

export function UseIsFirstRenderDemo() {
  const isFirst = useIsFirstRender();
  const [, setTick] = useState(0);

  return (
    <DemoStack>
      <DemoValue label="isFirstRender" value={isFirst ? 'true' : 'false'} />
      <Button size="sm" onClick={() => setTick((value) => value + 1)}>
        Re-render
      </Button>
    </DemoStack>
  );
}

export function UseRenderCountDemo() {
  const renderCount = useRenderCount();
  const [n, setN] = useState(0);

  return (
    <DemoStack>
      <DemoValue label="renders" value={renderCount} />
      <DemoValue label="state" value={n} />
      <Button size="sm" onClick={() => setN((value) => value + 1)}>
        Update state
      </Button>
    </DemoStack>
  );
}

export function UseLatestDemo() {
  const [count, setCount] = useState(0);
  const latest = useLatest(count);
  const [snapshot, setSnapshot] = useState<number | null>(null);

  const capture = useCallback(() => {
    setSnapshot(latest.current);
  }, [latest]);

  return (
    <DemoStack>
      <DemoValue label="count" value={count} />
      <DemoValue label="captured from ref" value={snapshot ?? '—'} />
      <DemoRow>
        <Button size="sm" onClick={() => setCount((value) => value + 1)}>
          Increment
        </Button>
        <Button size="sm" variant="outline" onClick={capture}>
          Read latest.current
        </Button>
      </DemoRow>
    </DemoStack>
  );
}
