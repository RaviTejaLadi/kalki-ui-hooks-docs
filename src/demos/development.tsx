import { useState } from 'react';
import { Button } from 'kalki-ui';
import { useLogger, useTrace } from 'kalki-ui-hooks';
import { DemoHint, DemoStack, DemoValue } from './ui';

export function UseLoggerDemo() {
  const [count, setCount] = useState(0);
  useLogger('LoggerDemo', { count });

  return (
    <DemoStack>
      <DemoValue label="count" value={count} />
      <Button size="sm" onClick={() => setCount((value) => value + 1)}>
        Re-render
      </Button>
      <DemoHint>Open the console to see mount, render, and unmount logs.</DemoHint>
    </DemoStack>
  );
}

export function UseTraceDemo() {
  const [count, setCount] = useState(0);
  useTrace(count, 'count');

  return (
    <DemoStack>
      <DemoValue label="count" value={count} />
      <Button size="sm" onClick={() => setCount((value) => value + 1)}>
        Increment
      </Button>
      <DemoHint>Each change logs {'{ from, to }'} in the console as [trace:count].</DemoHint>
    </DemoStack>
  );
}
