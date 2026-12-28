import type { HookData } from '@/types/HookData';

export const domEventsHooks: HookData[] = [
  {
    name: 'useClickOutside',
    path: 'use-click-outside',
    description:
      'Call a handler when a mousedown or touchstart happens outside a ref element. Built for dropdowns, dialogs, and popovers.',
    category: 'DOM Events',
    icon: '🖱️',
    code: `import { useRef, useState } from 'react';
import { useClickOutside } from 'kalki-ui-hooks';

function Dropdown() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button onClick={() => setOpen((value) => !value)}>Menu</button>
      {open && (
        <ul>
          <li>Profile</li>
          <li>Sign out</li>
        </ul>
      )}
    </div>
  );
}`,
    usage:
      'Pass a React ref to the element that should ignore outside clicks, and a handler that runs for any other mousedown or touchstart. Clicks inside the element (including children) are ignored. The latest handler is always used, so you do not need to memoize it. Attach the ref to the whole popover, not only the trigger, if the menu is a sibling you still want to treat as inside.',
    examples: [
      {
        title: 'Close a menu',
        description: 'Set open to false when the user clicks elsewhere.',
        code: `function PopoverMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button onClick={() => setOpen((v) => !v)}>Actions</button>
      {open && <div role="menu">Edit / Duplicate / Delete</div>}
    </div>
  );
}`,
      },
      {
        title: 'Ignore when already closed',
        description: 'The handler can no-op based on current state.',
        code: `function GuardedDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => {
    if (open) onClose();
  });

  return open ? <aside ref={ref}>Drawer content</aside> : null;
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'ref',
          type: 'RefObject<T | null>',
          description: 'Element that should ignore outside clicks.',
          required: true,
        },
        {
          name: 'handler',
          type: '(event: MouseEvent | TouchEvent) => void',
          description: 'Called with the originating mouse or touch event.',
          required: true,
        },
      ],
      returns: [],
    },
    features: ['Mouse and touch', 'Always uses the latest handler', 'Automatic listener cleanup'],
    tags: ['click-outside', 'dropdown', 'modal', 'popover'],
  },
  {
    name: 'useEventListener',
    path: 'use-event-listener',
    description:
      'Add an event listener to window, document, an element, or a ref, with automatic cleanup and a stable latest handler.',
    category: 'DOM Events',
    icon: '👂',
    code: `import { useEventListener } from 'kalki-ui-hooks';

function KeyLogger() {
  useEventListener('keydown', (event) => {
    console.log(event.key);
  });

  return null;
}`,
    usage:
      'By default the target is window. Pass a ref, HTMLElement, Document, Window, or MediaQueryList as the third argument. The handler is stored in a ref so the listener is not re-bound every render. The fourth argument accepts addEventListener options or a capture boolean; inline options objects do not re-attach the listener unnecessarily. The listener is removed on unmount or when eventName / element / option flags change.',
    examples: [
      {
        title: 'Listen on window',
        description: 'Default target is window.',
        code: `useEventListener('resize', () => {
  console.log(window.innerWidth);
});`,
      },
      {
        title: 'Listen on an element ref',
        description: 'Attach to a specific node.',
        code: `const ref = useRef<HTMLDivElement>(null);
useEventListener('scroll', onScroll, ref);`,
      },
      {
        title: 'Passive listener',
        description: 'Forward addEventListener options.',
        code: `useEventListener('wheel', onWheel, window, { passive: true });`,
      },
    ],
    api: {
      parameters: [
        { name: 'eventName', type: 'K extends keyof WindowEventMap', description: 'Event name.', required: true },
        {
          name: 'handler',
          type: '(event: WindowEventMap[K]) => void',
          description: 'Event handler. The latest version is always used.',
          required: true,
        },
        {
          name: 'element',
          type: 'RefObject<HTMLElement | null> | Window | Document | HTMLElement | MediaQueryList | null',
          description: 'Target. Defaults to window.',
          required: false,
          default: 'window',
        },
        {
          name: 'options',
          type: 'boolean | AddEventListenerOptions',
          description: 'Options forwarded to addEventListener.',
          required: false,
        },
      ],
      returns: [],
    },
    features: ['Window, document, element, or ref', 'Latest handler without rebinding', 'Automatic cleanup'],
    tags: ['event-listener', 'window', 'keydown', 'dom'],
  },
  {
    name: 'useKeyPress',
    path: 'use-key-press',
    description: 'Return true while a key (or one of several keys) is held down. Matches KeyboardEvent.key.',
    category: 'DOM Events',
    icon: '⌨️',
    code: `import { useKeyPress } from 'kalki-ui-hooks';

function ShortcutHint() {
  const isEnter = useKeyPress('Enter');
  const isSave = useKeyPress(['s', 'S']);

  return (
    <p>
      {isEnter ? 'Enter is down' : 'Press Enter'}
      {isSave ? ' · Save' : ''}
    </p>
  );
}`,
    usage:
      'Pass a single key string or an array. The hook listens to window keydown, keyup, and blur, tracking held matching keys in a Set so releasing one key in a list does not drop another still being held, and tab switches never leave a key stuck pressed. Use KeyboardEvent.key values such as "Enter", "Escape", "ArrowDown", or "a". Inline arrays are safely stabilized.',
    examples: [
      {
        title: 'Single key',
        description: 'Detect when Enter is held down.',
        code: `function EnterIndicator() {
  const isEnter = useKeyPress('Enter');
  return <span>{isEnter ? 'Enter pressed' : 'Press Enter'}</span>;
}`,
      },
      {
        title: 'Several keys',
        description: 'Track multiple keys simultaneously without losing state.',
        code: `function ModifierStatus() {
  const active = useKeyPress(['Shift', 'Control', 'Meta']);
  return <span>Modifier active: {active ? 'Yes' : 'No'}</span>;
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'targetKey',
          type: 'string | string[]',
          description: 'KeyboardEvent.key value, or a list of keys.',
          required: true,
        },
      ],
      returns: [{ name: 'pressed', type: 'boolean', description: 'True while the key is held down.' }],
    },
    features: ['Single key or a list', 'Uses KeyboardEvent.key', 'Automatic listener cleanup'],
    tags: ['keyboard', 'hotkey', 'keydown', 'shortcut'],
  },
  {
    name: 'useHover',
    path: 'use-hover',
    description:
      'Track whether the pointer is over an element via a callback ref. Returns hovered and the ref to attach.',
    category: 'DOM Events',
    icon: '👆',
    code: `import { useHover } from 'kalki-ui-hooks';

function TooltipTarget() {
  const { ref, hovered } = useHover<HTMLButtonElement>();

  return <button ref={ref}>{hovered ? 'Hovered' : 'Hover me'}</button>;
}`,
    usage:
      'Attach the returned callback ref to the element you want to observe. hovered becomes true on mouseenter and false on mouseleave. Generic the hook with the element type so the ref is typed. This uses a callback ref, not useRef — do not mix it with your own ref unless you compose them.',
    examples: [
      {
        title: 'Hover label',
        description: 'Swap text while the pointer is over the button.',
        code: `const { ref, hovered } = useHover<HTMLButtonElement>();
<button ref={ref}>{hovered ? 'Hovered' : 'Hover me'}</button>`,
      },
      {
        title: 'Show a tooltip',
        description: 'Render extra UI only while hovered.',
        code: `const { ref, hovered } = useHover<HTMLDivElement>();
<div ref={ref}>{hovered && <Tooltip />}</div>`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'ref', type: 'RefCallback<T>', description: 'Callback ref to attach to the observed element.' },
        { name: 'hovered', type: 'boolean', description: 'Whether the pointer is over the element.' },
      ],
    },
    features: ['Callback ref, no extra useRef', 'Typed for any HTMLElement', 'mouseenter / mouseleave'],
    tags: ['hover', 'mouseenter', 'tooltip', 'ref'],
  },
  {
    name: 'useFocus',
    path: 'use-focus',
    description: 'Track focus state on an element and expose programmatic focus() and blur() helpers.',
    category: 'DOM Events',
    icon: '🎯',
    code: `import { useFocus } from 'kalki-ui-hooks';

function SearchField() {
  const { ref, focused, focus, blur } = useFocus<HTMLInputElement>();

  return (
    <>
      <input ref={ref} placeholder="Search" />
      <button onClick={focus}>{focused ? 'Focused' : 'Focus'}</button>
      <button onClick={blur}>Blur</button>
    </>
  );
}`,
    usage:
      'Attach the callback ref to the focusable element. focused updates on native focus and blur events. focus() and blur() call the DOM methods on that node. Useful for command palettes, skip-to-content, and "search" shortcuts that move focus into an input.',
    examples: [
      {
        title: 'Focus an input from a button',
        description: 'Move keyboard focus programmatically.',
        code: `const { ref, focus } = useFocus<HTMLInputElement>();
<input ref={ref} />
<button onClick={focus}>Search</button>`,
      },
      {
        title: 'Style while focused',
        description: 'Drive a ring or label from the focused flag.',
        code: `const { ref, focused } = useFocus<HTMLInputElement>();
<input ref={ref} data-focused={focused} />`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'ref', type: 'RefCallback<T>', description: 'Callback ref to attach to the element.' },
        { name: 'focused', type: 'boolean', description: 'Whether the element currently has focus.' },
        { name: 'focus', type: '() => void', description: 'Programmatically focus the element.' },
        { name: 'blur', type: '() => void', description: 'Programmatically blur the element.' },
      ],
    },
    features: ['Focus flag plus helpers', 'Callback ref', 'Typed for any HTMLElement'],
    tags: ['focus', 'blur', 'input', 'a11y'],
  },
  {
    name: 'useLongPress',
    path: 'use-long-press',
    description:
      'Detect long-press on mouse and touch. Returns handlers to spread onto an element, with optional start, finish, and cancel callbacks.',
    category: 'DOM Events',
    icon: '👇',
    code: `import { useLongPress } from 'kalki-ui-hooks';

function DeleteButton() {
  const longPress = useLongPress(() => deleteItem(), { delay: 500 });

  return <button {...longPress}>Hold to delete</button>;
}`,
    usage:
      'Spread the returned handlers onto a button or other element. After delay milliseconds (default 400) of mousedown or touchstart, callback fires. Releasing early or leaving the element with the mouse cancels, and unmounting clears any pending timer. onStart runs when the press begins, onFinish after a successful long press, and onCancel if released early. The latest callbacks are always used.',
    examples: [
      {
        title: 'Hold to delete',
        description: 'Fire an action after half a second.',
        code: `const longPress = useLongPress(() => deleteItem(), { delay: 500 });
<button {...longPress}>Hold to delete</button>`,
      },
      {
        title: 'Lifecycle callbacks',
        description: 'Show progress UI while the user is holding.',
        code: `const longPress = useLongPress(onDelete, {
  delay: 600,
  onStart: () => setHolding(true),
  onFinish: () => setHolding(false),
  onCancel: () => setHolding(false),
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'callback',
          type: '(event: MouseEvent | TouchEvent) => void',
          description: 'Called when the press lasts longer than delay.',
          required: true,
        },
        {
          name: 'options.delay',
          type: 'number',
          description: 'Press duration in milliseconds before firing.',
          required: false,
          default: '400',
        },
        {
          name: 'options.onStart',
          type: '(event: MouseEvent | TouchEvent) => void',
          description: 'Called when the press starts.',
          required: false,
        },
        {
          name: 'options.onFinish',
          type: '(event: MouseEvent | TouchEvent) => void',
          description: 'Called after a successful long press.',
          required: false,
        },
        {
          name: 'options.onCancel',
          type: '(event: MouseEvent | TouchEvent) => void',
          description: 'Called if the press is released early.',
          required: false,
        },
      ],
      returns: [
        { name: 'onMouseDown', type: '(event: MouseEvent) => void', description: 'Start handler for mouse.' },
        { name: 'onMouseUp', type: '(event: MouseEvent) => void', description: 'Release handler for mouse.' },
        { name: 'onMouseLeave', type: '(event: MouseEvent) => void', description: 'Cancel when the pointer leaves.' },
        { name: 'onTouchStart', type: '(event: TouchEvent) => void', description: 'Start handler for touch.' },
        { name: 'onTouchEnd', type: '(event: TouchEvent) => void', description: 'Release handler for touch.' },
      ],
    },
    features: ['Mouse and touch', 'Configurable delay', 'Start, finish, and cancel hooks', 'Spread onto any element'],
    tags: ['long-press', 'touch', 'gesture', 'hold'],
  },
  {
    name: 'useDrag',
    path: 'use-drag',
    description: 'Track pointer drag on an element and expose a translated { x, y } position plus an isDragging flag.',
    category: 'DOM Events',
    icon: '🤏',
    code: `import { useDrag } from 'kalki-ui-hooks';

function Card() {
  const { ref, isDragging, position, reset } = useDrag<HTMLDivElement>();

  return (
    <div>
      <div
        ref={ref}
        style={{
          transform: \`translate(\${position.x}px, \${position.y}px)\`,
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
      >
        Drag me
      </div>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
    usage:
      'Attach the callback ref to the draggable node. The hook uses Pointer Events and setPointerCapture, so it works with mouse, pen, and touch. position is the cumulative translation from the origin, not the pointer coordinates. Apply it with CSS transform. reset() returns the element to { x: 0, y: 0 }. This is position tracking, not HTML5 drag-and-drop.',
    examples: [
      {
        title: 'Move a card',
        description: 'Bind translate to the drag position.',
        code: `const { ref, position, isDragging } = useDrag<HTMLDivElement>();
<div
  ref={ref}
  style={{ transform: \`translate(\${position.x}px, \${position.y}px)\` }}
/>`,
      },
      {
        title: 'Reset to origin',
        description: 'Snap back with the reset helper.',
        code: `const { reset } = useDrag<HTMLDivElement>();
<button onClick={reset}>Snap back</button>`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'ref', type: 'RefCallback<T>', description: 'Callback ref for the draggable element.' },
        { name: 'isDragging', type: 'boolean', description: 'Whether a drag is in progress.' },
        { name: 'position', type: '{ x: number; y: number }', description: 'Current translated position.' },
        { name: 'reset', type: '() => void', description: 'Reset position to the origin.' },
      ],
    },
    features: ['Pointer Events with capture', 'Mouse, pen, and touch', 'Cumulative x / y translation', 'reset helper'],
    tags: ['drag', 'pointer', 'position', 'gesture'],
  },
  {
    name: 'useIntersectionObserver',
    path: 'use-intersection-observer',
    description:
      'Observe when an element enters or leaves the viewport (or another root). Returns isIntersecting and the latest entry.',
    category: 'DOM Events',
    icon: '👁️',
    code: `import { useIntersectionObserver } from 'kalki-ui-hooks';

function LazyImage({ src }: { src: string }) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>();

  return <div ref={ref}>{isIntersecting && <img src={src} alt="" />}</div>;
}`,
    usage:
      'Attach the callback ref to the target. options is a standard IntersectionObserverInit: root, rootMargin, and threshold. Inline options objects do not recreate the observer every render. isIntersecting is true when the element intersects the root. entry exposes the full IntersectionObserverEntry for intersectionRatio and boundingClientRect. Use it for lazy loading, infinite scroll sentinels, and enter animations.',
    examples: [
      {
        title: 'Lazy load',
        description: 'Mount a heavy child only once it is on screen.',
        code: `const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>();
<div ref={ref}>{isIntersecting && <Chart />}</div>`,
      },
      {
        title: 'Earlier trigger',
        description: 'Expand the root margin so loading starts before the element is visible.',
        code: `const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
  rootMargin: '200px',
  threshold: 0.1,
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'options',
          type: 'IntersectionObserverInit',
          description: 'root, rootMargin, and threshold.',
          required: false,
        },
      ],
      returns: [
        { name: 'ref', type: 'RefCallback<T>', description: 'Callback ref for the observed element.' },
        { name: 'entry', type: 'IntersectionObserverEntry | null', description: 'Latest intersection entry.' },
        { name: 'isIntersecting', type: 'boolean', description: 'Whether the element intersects the root.' },
      ],
    },
    features: ['Lazy loading and sentinels', 'Full IntersectionObserver options', 'isIntersecting convenience flag'],
    tags: ['intersection', 'lazy', 'viewport', 'observer'],
  },
  {
    name: 'useResizeObserver',
    path: 'use-resize-observer',
    description:
      'Observe an element’s content-box width and height. Updates when that element resizes, not only when the window does.',
    category: 'DOM Events',
    icon: '📏',
    code: `import { useResizeObserver } from 'kalki-ui-hooks';

function Box() {
  const { ref, width, height } = useResizeObserver<HTMLDivElement>();

  return (
    <div ref={ref}>
      {Math.round(width)} × {Math.round(height)}
    </div>
  );
}`,
    usage:
      'Unlike useWindowSize, this tracks a specific element. Attach the callback ref; width and height come from contentRect. entry is the latest ResizeObserverEntry if you need borderBoxSize or contentBoxSize. Values start at 0 until the element is mounted. Ideal for charts, masonry, and components that size themselves to a parent.',
    examples: [
      {
        title: 'Measure a container',
        description: 'Feed width into a chart library.',
        code: `const { ref, width, height } = useResizeObserver<HTMLDivElement>();
<div ref={ref}><Chart width={width} height={height} /></div>`,
      },
      {
        title: 'Use the raw entry',
        description: 'Read border-box size when you need it.',
        code: `const { ref, entry } = useResizeObserver<HTMLDivElement>();`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'ref', type: 'RefCallback<T>', description: 'Callback ref for the observed element.' },
        { name: 'width', type: 'number', description: 'Content box width.' },
        { name: 'height', type: 'number', description: 'Content box height.' },
        { name: 'entry', type: 'ResizeObserverEntry | null', description: 'Latest resize observer entry.' },
      ],
    },
    features: ['Element size, not window size', 'contentRect width and height', 'Full ResizeObserver entry'],
    tags: ['resize', 'observer', 'measure', 'chart'],
  },
  {
    name: 'useMutationObserver',
    path: 'use-mutation-observer',
    description: 'Observe DOM mutations on an element. Returns a callback ref to attach to the target.',
    category: 'DOM Events',
    icon: '🔬',
    code: `import { useMutationObserver } from 'kalki-ui-hooks';

function LiveRegion() {
  const { ref } = useMutationObserver((mutations) => {
    console.log(mutations.length, 'changes');
  });

  return <div ref={ref} />;
}`,
    usage:
      'The callback receives MutationRecord[] and the observer instance, same as MutationObserver. Default options observe childList, subtree, and attributes, and inline options objects do not recreate the observer every render. Pass a custom MutationObserverInit to watch characterData or a shallow child list only. The latest callback is always used. Prefer this for integrating with non-React DOM updates, not as a substitute for React state.',
    examples: [
      {
        title: 'Watch children',
        description: 'Log when nodes are added or removed.',
        code: `const { ref } = useMutationObserver((mutations) => {
  console.log(mutations);
});`,
      },
      {
        title: 'Attributes only',
        description: 'Narrow the observer config.',
        code: `const { ref } = useMutationObserver(onMutate, {
  childList: false,
  subtree: false,
  attributes: true,
  attributeFilter: ['class'],
});`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'callback',
          type: 'MutationCallback',
          description: 'Called with mutation records.',
          required: true,
        },
        {
          name: 'options',
          type: 'MutationObserverInit',
          description: 'Observer options.',
          required: false,
          default: '{ childList: true, subtree: true, attributes: true }',
        },
      ],
      returns: [{ name: 'ref', type: 'RefCallback<T>', description: 'Callback ref for the observed element.' }],
    },
    features: [
      'Standard MutationObserver options',
      'Latest callback without rebinding',
      'Automatic disconnect on unmount',
    ],
    tags: ['mutation', 'observer', 'dom', 'childList'],
  },
];
