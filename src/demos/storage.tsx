import { useState } from 'react';
import { Button } from 'kalki-ui';
import { useCookie, useHistoryState, useIndexedDB } from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, demoTextareaClassName } from './ui';

export function UseCookieDemo() {
  const { value, set, remove } = useCookie('demo-theme', 'light', { days: 7 });

  return (
    <DemoStack>
      <DemoValue label="cookie" value={value ?? 'null'} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => set('light')}>
          Light
        </Button>
        <Button size="sm" variant="outline" onClick={() => set('dark')}>
          Dark
        </Button>
        <Button size="sm" variant="ghost" onClick={remove}>
          Remove
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseIndexedDBDemo() {
  const { value, set, remove, loading, error } = useIndexedDB<string>('kalki-ui-hooks-docs', 'demos', 'draft', '');
  const [text, setText] = useState('');

  return (
    <DemoStack>
      {loading ? <DemoHint>Loading IndexedDB…</DemoHint> : null}
      {error ? <DemoHint>{error.message}</DemoHint> : null}
      <textarea
        className={demoTextareaClassName}
        value={text || value || ''}
        onChange={(event) => setText(event.target.value)}
        placeholder="Offline draft"
      />
      <DemoRow>
        <Button size="sm" onClick={() => void set(text || value || '')}>
          Save
        </Button>
        <Button size="sm" variant="outline" onClick={() => void remove()}>
          Delete
        </Button>
      </DemoRow>
      <DemoValue label="stored" value={value || '—'} />
    </DemoStack>
  );
}

export function UseHistoryStateDemo() {
  const { state: step, setState, replaceState } = useHistoryState(0, 'demo-wizard');

  return (
    <DemoStack>
      <DemoValue label="step" value={step + 1} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => setState(Math.max(0, step - 1))} disabled={step === 0}>
          Back
        </Button>
        <Button size="sm" onClick={() => setState(step + 1)}>
          Next (push)
        </Button>
        <Button size="sm" variant="outline" onClick={() => replaceState(0)}>
          Restart (replace)
        </Button>
      </DemoRow>
      <DemoHint>Use the browser Back button after Next — the step restores.</DemoHint>
    </DemoStack>
  );
}
