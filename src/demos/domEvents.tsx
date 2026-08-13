import { useRef, useState } from 'react';
import { Button } from 'kalki-ui';
import {
  useClickOutside,
  useDrag,
  useEventListener,
  useFocus,
  useHover,
  useIntersectionObserver,
  useKeyPress,
  useLongPress,
  useMutationObserver,
  useResizeObserver,
} from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, bindRef } from './ui';

export function UseClickOutsideDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useClickOutside(ref, () => setOpen(false));

  return (
    <DemoStack>
      <div className="relative inline-block" ref={ref}>
        <Button size="sm" onClick={() => setOpen((value) => !value)}>
          {open ? 'Close menu' : 'Open menu'}
        </Button>
        {open ? (
          <div className="absolute z-10 mt-2 w-40 rounded-md border border-border bg-background p-2 text-sm shadow-sm">
            Click outside to close
          </div>
        ) : null}
      </div>
    </DemoStack>
  );
}

export function UseEventListenerDemo() {
  const [key, setKey] = useState('—');
  useEventListener('keydown', (event) => setKey(event.key));

  return (
    <DemoStack>
      <DemoValue label="last key" value={key} />
      <DemoHint>Press any key while this page is focused.</DemoHint>
    </DemoStack>
  );
}

export function UseKeyPressDemo() {
  const enter = useKeyPress('Enter');
  const shift = useKeyPress('Shift');

  return (
    <DemoStack>
      <DemoValue label="Enter" value={enter ? 'down' : 'up'} />
      <DemoValue label="Shift" value={shift ? 'down' : 'up'} />
    </DemoStack>
  );
}

export function UseHoverDemo() {
  const { ref, hovered } = useHover<HTMLDivElement>();

  return (
    <div
      ref={bindRef(ref)}
      className="flex h-20 items-center justify-center rounded-md border border-dashed border-border bg-background text-sm"
    >
      {hovered ? 'Hovered' : 'Hover this box'}
    </div>
  );
}

export function UseFocusDemo() {
  const { ref, focused, focus, blur } = useFocus<HTMLInputElement>();

  return (
    <DemoStack>
      <input
        ref={bindRef(ref)}
        className="h-9 max-w-xs rounded-md border border-input bg-background px-3 text-sm"
        placeholder="Focus me"
      />
      <DemoValue label="focused" value={focused ? 'true' : 'false'} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={focus}>
          Focus
        </Button>
        <Button size="sm" variant="outline" onClick={blur}>
          Blur
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseLongPressDemo() {
  const [status, setStatus] = useState('idle');
  const handlers = useLongPress(() => setStatus('fired'), {
    delay: 600,
    onStart: () => setStatus('holding'),
    onCancel: () => setStatus('cancelled'),
  });

  return (
    <DemoStack>
      <DemoValue label="status" value={status} />
      <button
        type="button"
        className="inline-flex h-8 items-center rounded-md border border-border bg-background px-3 text-sm font-medium hover:bg-muted"
        {...handlers}
      >
        Hold for 600ms
      </button>
    </DemoStack>
  );
}

export function UseDragDemo() {
  const { ref, isDragging, position, reset } = useDrag<HTMLDivElement>();

  return (
    <DemoStack>
      <div className="relative h-40 overflow-hidden rounded-md border border-border bg-background">
        <div
          ref={bindRef(ref)}
          className="absolute left-4 top-4 flex h-12 w-24 cursor-grab items-center justify-center rounded-md border border-border bg-muted text-xs font-medium"
          style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        >
          {isDragging ? 'Dragging' : 'Drag me'}
        </div>
      </div>
      <DemoValue label="position" value={`${Math.round(position.x)}, ${Math.round(position.y)}`} />
      <Button size="sm" variant="outline" onClick={reset}>
        Reset
      </Button>
    </DemoStack>
  );
}

export function UseIntersectionObserverDemo() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.5 });

  return (
    <DemoStack>
      <DemoValue label="isIntersecting" value={isIntersecting ? 'true' : 'false'} />
      <div className="h-32 overflow-auto rounded-md border border-border bg-background p-3 text-sm">
        <p className="mb-24 text-muted-foreground">Scroll down</p>
        <div ref={bindRef(ref)} className="rounded-md bg-primary/10 px-3 py-6 text-center">
          Sentinel
        </div>
        <p className="mt-24 text-muted-foreground">End</p>
      </div>
    </DemoStack>
  );
}

export function UseResizeObserverDemo() {
  const { ref, width, height } = useResizeObserver<HTMLDivElement>();

  return (
    <DemoStack>
      <div
        ref={bindRef(ref)}
        className="flex h-24 min-h-16 min-w-[160px] resize items-center justify-center overflow-auto rounded-md border border-dashed border-border bg-background text-sm"
      >
        {Math.round(width)} × {Math.round(height)}
      </div>
      <DemoHint>Drag the corner to resize the box.</DemoHint>
    </DemoStack>
  );
}

export function UseMutationObserverDemo() {
  const [count, setCount] = useState(0);
  const [mutations, setMutations] = useState(0);
  const { ref } = useMutationObserver(() => setMutations((value) => value + 1));

  return (
    <DemoStack>
      <div ref={bindRef(ref)} className="rounded-md border border-border bg-background px-3 py-2 text-sm">
        Child count: {count}
      </div>
      <DemoValue label="mutation batches" value={mutations} />
      <Button size="sm" variant="outline" onClick={() => setCount((value) => value + 1)}>
        Mutate DOM via React
      </Button>
    </DemoStack>
  );
}
