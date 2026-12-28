import type { HookData } from '@/types/HookData';

export const timersHooks: HookData[] = [
  {
    name: 'useTimeout',
    path: 'use-timeout',
    description:
      'Run a callback after a delay with automatic cleanup, plus reset and clear controls. Pass null as the delay to pause without dropping the callback.',
    category: 'Timers',
    icon: '⏰',
    code: `import { useState } from 'react';
import { useTimeout } from 'kalki-ui-hooks';

function Toast() {
  const [visible, setVisible] = useState(true);
  const { reset, clear } = useTimeout(() => setVisible(false), 3000);

  if (!visible) return null;

  return (
    <div>
      <p>Saved</p>
      <button onClick={reset}>Stay a bit longer</button>
      <button onClick={clear}>Keep open</button>
    </div>
  );
}`,
    usage:
      'useTimeout schedules a callback once after delay milliseconds. The latest callback is always used, so you do not need to memoize it. Changing delay restarts the timer. Pass null to pause. reset() restarts from the current delay; clear() cancels the pending timeout. The timer is cleared automatically on unmount.',
    examples: [
      {
        title: 'Auto-dismiss UI',
        description: 'Hide a toast after three seconds.',
        code: `const [visible, setVisible] = useState(true);
useTimeout(() => setVisible(false), 3000);`,
      },
      {
        title: 'Pause with a null delay',
        description: 'Keep the callback but stop the timer until a delay is provided again.',
        code: `const [paused, setPaused] = useState(false);
useTimeout(() => saveDraft(), paused ? null : 2000);`,
      },
      {
        title: 'Restart or cancel',
        description: 'Expose reset and clear when the user interacts with the UI.',
        code: `const { reset, clear } = useTimeout(() => setVisible(false), 4000);

<button onClick={reset}>Restart timer</button>
<button onClick={clear}>Cancel</button>`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'callback',
          type: '() => void',
          description: 'Function to run after the delay. The latest version is always invoked.',
          required: true,
        },
        {
          name: 'delay',
          type: 'number | null',
          description: 'Delay in milliseconds. Pass null to pause the timeout.',
          required: true,
        },
      ],
      returns: [
        { name: 'reset', type: '() => void', description: 'Restart the timeout using the current delay.' },
        { name: 'clear', type: '() => void', description: 'Cancel the pending timeout.' },
      ],
    },
    features: [
      'Automatic cleanup on unmount',
      'Always calls the latest callback',
      'Pause by passing a null delay',
      'Reset and clear controls',
    ],
    tags: ['timeout', 'timer', 'delay', 'setTimeout'],
  },
  {
    name: 'useInterval',
    path: 'use-interval',
    description:
      'Repeat a callback on an interval with automatic cleanup. Pass null as the delay to pause without losing the callback.',
    category: 'Timers',
    icon: '🔁',
    code: `import { useState } from 'react';
import { useInterval } from 'kalki-ui-hooks';

function Clock() {
  const [time, setTime] = useState(new Date());
  const { clear } = useInterval(() => setTime(new Date()), 1000);

  return (
    <div>
      <p>{time.toLocaleTimeString()}</p>
      <button onClick={clear}>Stop</button>
    </div>
  );
}`,
    usage:
      'useInterval runs callback every delay milliseconds. The latest callback is always used. Pass null to pause. Changing delay restarts the interval. reset() restarts from the current delay; clear() stops it. The interval is cleared on unmount.',
    examples: [
      {
        title: 'Live clock',
        description: 'Update the time once per second.',
        code: `const [time, setTime] = useState(new Date());
useInterval(() => setTime(new Date()), 1000);`,
      },
      {
        title: 'Pause polling',
        description: 'Stop the interval while a tab is hidden or a toggle is off.',
        code: `const visible = usePageVisibility();
useInterval(fetchLatest, visible ? 5000 : null);`,
      },
      {
        title: 'Restart after an error',
        description: 'Call reset() to start a fresh interval.',
        code: `const { reset, clear } = useInterval(poll, 2000);

<button onClick={reset}>Retry</button>
<button onClick={clear}>Stop polling</button>`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'callback',
          type: '() => void',
          description: 'Function to run on each tick. The latest version is always invoked.',
          required: true,
        },
        {
          name: 'delay',
          type: 'number | null',
          description: 'Interval in milliseconds. Pass null to pause.',
          required: true,
        },
      ],
      returns: [
        { name: 'reset', type: '() => void', description: 'Restart the interval using the current delay.' },
        { name: 'clear', type: '() => void', description: 'Cancel the running interval.' },
      ],
    },
    features: [
      'Automatic cleanup on unmount',
      'Always calls the latest callback',
      'Pause with a null delay',
      'Reset and clear controls',
    ],
    tags: ['interval', 'timer', 'polling', 'setInterval'],
  },
  {
    name: 'useCountdown',
    path: 'use-countdown',
    description:
      'A countdown timer with start, pause, and reset. Useful for resend-code delays, quizzes, and limited-time UI.',
    category: 'Timers',
    icon: '⏲️',
    code: `import { useCountdown } from 'kalki-ui-hooks';

function ResendCode() {
  const { count, isRunning, start, reset } = useCountdown({
    countStart: 30,
  });

  return (
    <button disabled={isRunning} onClick={isRunning ? undefined : start}>
      {isRunning ? \`Resend in \${count}s\` : 'Resend code'}
    </button>
  );
}`,
    usage:
      'useCountdown counts down from countStart to countStop (default 0) on intervalMs (default 1000). It starts paused. start() runs or resumes (and is a no-op if already at countStop), pause() freezes the current count, and reset() restores countStart and pauses. When the count reaches countStop, the timer stops cleanly outside the state updater.',
    examples: [
      {
        title: 'Resend cooldown',
        description: 'Disable a button until the countdown finishes.',
        code: `const { count, isRunning, start } = useCountdown({ countStart: 30 });

<button disabled={isRunning} onClick={start}>
  {isRunning ? \`Wait \${count}s\` : 'Send'}
</button>`,
      },
      {
        title: 'Custom interval and stop value',
        description: 'Tick every 100ms and stop at 10 instead of 0.',
        code: `const { count, start, pause, reset } = useCountdown({
  countStart: 100,
  intervalMs: 100,
  countStop: 10,
});`,
      },
      {
        title: 'Pause and resume',
        description: 'Freeze the remaining time, then continue from the same count.',
        code: `const { count, isRunning, start, pause, reset } = useCountdown({
  countStart: 60,
});

<button onClick={isRunning ? pause : start}>
  {isRunning ? 'Pause' : 'Start'}
</button>
<button onClick={reset}>Reset</button>`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'options.countStart',
          type: 'number',
          description: 'Starting count value.',
          required: true,
        },
        {
          name: 'options.intervalMs',
          type: 'number',
          description: 'Tick interval in milliseconds.',
          required: false,
          default: '1000',
        },
        {
          name: 'options.countStop',
          type: 'number',
          description: 'Value at which the countdown stops.',
          required: false,
          default: '0',
        },
      ],
      returns: [
        { name: 'count', type: 'number', description: 'Current countdown value.' },
        { name: 'isRunning', type: 'boolean', description: 'Whether the countdown is currently ticking.' },
        { name: 'start', type: '() => void', description: 'Start or resume the countdown.' },
        { name: 'pause', type: '() => void', description: 'Pause at the current count.' },
        { name: 'reset', type: '() => void', description: 'Restore countStart and pause.' },
      ],
    },
    features: [
      'Start, pause, and reset controls',
      'Configurable tick interval',
      'Stops automatically at countStop',
      'Starts paused until you call start()',
    ],
    tags: ['countdown', 'timer', 'otp', 'cooldown'],
  },
];
