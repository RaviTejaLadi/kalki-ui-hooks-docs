import { useRef, useState } from 'react';
import { Button } from 'kalki-ui';
import { useDebounce, useMemoOne, useRenderCount, useThrottle, useWhyDidYouUpdate } from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, demoInputClassName } from './ui';

export function UseDebounceDemo() {
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 400);

  return (
    <DemoStack>
      <input
        className={demoInputClassName}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type quickly"
      />
      <DemoValue label="immediate" value={query || '—'} />
      <DemoValue label="debounced (400ms)" value={debounced || '—'} />
    </DemoStack>
  );
}

export function UseThrottleDemo() {
  const [clicks, setClicks] = useState(0);
  const throttled = useThrottle(clicks, 1000);

  return (
    <DemoStack>
      <DemoValue label="clicks" value={clicks} />
      <DemoValue label="throttled (1s)" value={throttled} />
      <Button size="sm" onClick={() => setClicks((value) => value + 1)}>
        Click rapidly
      </Button>
    </DemoStack>
  );
}

function WhyUpdateInner({ label, count }: { label: string; count: number }) {
  useWhyDidYouUpdate('WhyUpdateDemo', { label, count });
  return (
    <DemoStack>
      <DemoValue label="label" value={label} />
      <DemoValue label="count" value={count} />
      <DemoHint>Changed keys are logged in the browser console as [why-did-you-update].</DemoHint>
    </DemoStack>
  );
}

export function UseWhyDidYouUpdateDemo() {
  const [label, setLabel] = useState('demo');
  const [count, setCount] = useState(0);

  return (
    <DemoStack>
      <WhyUpdateInner label={label} count={count} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => setCount((value) => value + 1)}>
          Change count
        </Button>
        <Button size="sm" variant="outline" onClick={() => setLabel((value) => `${value}!`)}>
          Change label
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseMemoOneDemo() {
  const [seed, setSeed] = useState(3);
  const [noise, setNoise] = useState(0);
  const computeCount = useRef(0);
  const renderCount = useRenderCount();

  const doubled = useMemoOne(() => {
    computeCount.current += 1;
    return seed * 2;
  }, [seed]);

  return (
    <DemoStack>
      <DemoValue label="seed" value={seed} />
      <DemoValue label="memoized seed × 2" value={doubled} />
      <DemoValue label="factory runs" value={computeCount.current} />
      <DemoValue label="renders" value={renderCount} />
      <DemoRow>
        <Button size="sm" onClick={() => setSeed((value) => value + 1)}>
          Change seed
        </Button>
        <Button size="sm" variant="outline" onClick={() => setNoise((value) => value + 1)}>
          Re-render only ({noise})
        </Button>
      </DemoRow>
      <DemoHint>Re-render only should increase renders, not factory runs.</DemoHint>
    </DemoStack>
  );
}
