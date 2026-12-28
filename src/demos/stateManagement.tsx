import { useState } from 'react';
import { Button, Text, UnOrderedList, UnOrderedListItem } from 'kalki-ui';
import {
  useArray,
  useCounter,
  useLocalStorage,
  useMap,
  usePrevious,
  useSessionStorage,
  useSet,
  useToggle,
} from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, demoInputClassName } from './ui';

export function UseToggleDemo() {
  const { value, toggle, setTrue, setFalse } = useToggle(false);

  return (
    <DemoStack>
      <DemoValue label="value" value={value ? 'true' : 'false'} />
      <DemoRow>
        <Button size="sm" onClick={toggle}>
          Toggle
        </Button>
        <Button size="sm" variant="outline" onClick={setTrue}>
          Set true
        </Button>
        <Button size="sm" variant="outline" onClick={setFalse}>
          Set false
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseCounterDemo() {
  const { count, increment, decrement, reset, set } = useCounter(0, { min: 0, max: 10, step: 1 });

  return (
    <DemoStack>
      <DemoValue label="count" value={count} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={decrement}>
          −
        </Button>
        <Button size="sm" variant="outline" onClick={increment}>
          +
        </Button>
        <Button size="sm" variant="outline" onClick={() => set(5)}>
          Set 5
        </Button>
        <Button size="sm" variant="outline" onClick={reset}>
          Reset
        </Button>
      </DemoRow>
      <DemoHint>Clamped between 0 and 10.</DemoHint>
    </DemoStack>
  );
}

export function UseArrayDemo() {
  const { array, push, remove, clear } = useArray<string>(['Learn React']);
  const [text, setText] = useState('');

  return (
    <DemoStack>
      <DemoRow>
        <input
          className={demoInputClassName}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add an item"
        />
        <Button
          size="sm"
          onClick={() => {
            if (!text.trim()) return;
            push(text.trim());
            setText('');
          }}
        >
          Push
        </Button>
        <Button size="sm" variant="outline" onClick={clear}>
          Clear
        </Button>
      </DemoRow>
      <UnOrderedList type="none" className="space-y-2 pl-0">
        {array.map((item, index) => (
          <UnOrderedListItem
            key={`${item}-${index}`}
            className="flex items-center justify-between gap-3 rounded-md border border-border/70 bg-background px-3 py-2 text-sm text-foreground"
          >
            <Text size="sm">{item}</Text>
            <Button size="sm" variant="ghost" onClick={() => remove(index)}>
              Remove
            </Button>
          </UnOrderedListItem>
        ))}
      </UnOrderedList>
    </DemoStack>
  );
}

export function UseMapDemo() {
  const {
    get,
    set,
    delete: remove,
    size,
    reset,
  } = useMap<string, string>([
    ['theme', 'dark'],
    ['language', 'en'],
  ]);

  return (
    <DemoStack>
      <DemoValue label="size" value={size} />
      <DemoValue label="theme" value={get('theme') ?? '—'} />
      <DemoValue label="language" value={get('language') ?? '—'} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => set('theme', get('theme') === 'dark' ? 'light' : 'dark')}>
          Toggle theme
        </Button>
        <Button size="sm" variant="outline" onClick={() => remove('language')}>
          Delete language
        </Button>
        <Button size="sm" variant="outline" onClick={reset}>
          Reset
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseSetDemo() {
  const tags = ['react', 'typescript', 'hooks', 'vite'];
  const { has, toggle, toArray, clear } = useSet<string>(['react']);

  return (
    <DemoStack>
      <DemoRow>
        {tags.map((tag) => (
          <Button key={tag} size="sm" variant={has(tag) ? 'primary' : 'outline'} onClick={() => toggle(tag)}>
            {tag}
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={clear}>
          Clear
        </Button>
      </DemoRow>
      <DemoValue label="selected" value={toArray().join(', ') || 'none'} />
    </DemoStack>
  );
}

export function UsePreviousDemo() {
  const [count, setCount] = useState(0);
  const previous = usePrevious(count);

  return (
    <DemoStack>
      <DemoValue label="current" value={count} />
      <DemoValue label="previous" value={previous ?? 'undefined'} />
      <Button size="sm" onClick={() => setCount((value) => value + 1)}>
        Increment
      </Button>
    </DemoStack>
  );
}

export function UseLocalStorageDemo() {
  const [name, setName] = useLocalStorage('demo-username', 'Guest');

  return (
    <DemoStack>
      <input
        className={demoInputClassName}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Your name"
      />
      <DemoValue label="stored" value={name} />
      <DemoHint>Refresh the page — the value stays in localStorage.</DemoHint>
    </DemoStack>
  );
}

export function UseSessionStorageDemo() {
  const [draft, setDraft] = useSessionStorage('demo-draft', '');

  return (
    <DemoStack>
      <input
        className={demoInputClassName}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Tab-only draft"
      />
      <DemoValue label="stored" value={draft || '—'} />
      <DemoHint>Survives refresh in this tab, not a new tab.</DemoHint>
    </DemoStack>
  );
}
