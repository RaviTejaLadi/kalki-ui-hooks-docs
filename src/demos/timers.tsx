import { useState } from 'react';
import { Button } from 'kalki-ui';
import { useCountdown, useInterval, useTimeout } from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue } from './ui';

export function UseTimeoutDemo() {
  const [visible, setVisible] = useState(true);
  const { reset, clear } = useTimeout(() => setVisible(false), visible ? 3000 : null);

  return (
    <DemoStack>
      <DemoValue label="toast" value={visible ? 'visible' : 'hidden'} />
      <DemoRow>
        <Button
          size="sm"
          onClick={() => {
            setVisible(true);
            reset();
          }}
        >
          Show again
        </Button>
        <Button size="sm" variant="outline" onClick={clear} disabled={!visible}>
          Keep open
        </Button>
      </DemoRow>
      <DemoHint>Hides automatically after 3 seconds unless you keep it open.</DemoHint>
    </DemoStack>
  );
}

export function UseIntervalDemo() {
  const [ticks, setTicks] = useState(0);
  const [running, setRunning] = useState(true);
  const { clear, reset } = useInterval(() => setTicks((value) => value + 1), running ? 1000 : null);

  return (
    <DemoStack>
      <DemoValue label="ticks" value={ticks} />
      <DemoRow>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setRunning((value) => !value);
            if (running) clear();
            else reset();
          }}
        >
          {running ? 'Pause' : 'Resume'}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setTicks(0);
            reset();
          }}
        >
          Reset
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseCountdownDemo() {
  const { count, isRunning, start, pause, reset } = useCountdown({ countStart: 10 });

  return (
    <DemoStack>
      <DemoValue label="count" value={count} />
      <DemoValue label="isRunning" value={isRunning ? 'true' : 'false'} />
      <DemoRow>
        <Button size="sm" onClick={start} disabled={isRunning}>
          Start
        </Button>
        <Button size="sm" variant="outline" onClick={pause} disabled={!isRunning}>
          Pause
        </Button>
        <Button size="sm" variant="outline" onClick={reset}>
          Reset
        </Button>
      </DemoRow>
    </DemoStack>
  );
}
