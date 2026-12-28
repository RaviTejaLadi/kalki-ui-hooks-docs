import type { HookData } from '@/types/HookData';

export const browserApisHooks: HookData[] = [
  {
    name: 'useGeolocation',
    path: 'use-geolocation',
    description: 'Read the device position with loading and error state. Watches for updates via the Geolocation API.',
    category: 'Browser APIs',
    icon: '📍',
    code: `import { useGeolocation } from 'kalki-ui-hooks';

function MapPin() {
  const { latitude, longitude, loading, error, accuracy } = useGeolocation();

  if (loading) return <p>Locating…</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <p>
      {latitude}, {longitude} (±{accuracy}m)
    </p>
  );
}`,
    usage:
      'On mount the hook calls getCurrentPosition and watchPosition. Inline options objects (enableHighAccuracy, timeout, maximumAge) do not restart the watcher on every render. loading stays true until the first success or error. Coordinates, accuracy, altitude, heading, speed, and timestamp come from GeolocationCoordinates. error is a GeolocationPositionError or a plain Error when the API is missing. The watch is cleared on unmount. Requires a user permission prompt.',
    examples: [
      {
        title: 'Show coordinates',
        description: 'Wait for loading, handle errors, then render latitude and longitude.',
        code: `function LocationReadout() {
  const { latitude, longitude, accuracy, loading, error } = useGeolocation();

  if (loading) return <p>Finding your location…</p>;
  if (error) return <p>Location unavailable: {error.message}</p>;

  return <p>{latitude?.toFixed(4)}, {longitude?.toFixed(4)} (±{Math.round(accuracy ?? 0)}m)</p>;
}`,
      },
      {
        title: 'High accuracy with timeout',
        description: 'Forward Geolocation options for GPS-level precision.',
        code: `function HighAccuracyPin() {
  const position = useGeolocation({
    enableHighAccuracy: true,
    timeout: 10_000,
    maximumAge: 60_000,
  });

  return <pre>{JSON.stringify({ lat: position.latitude, lng: position.longitude }, null, 2)}</pre>;
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'options',
          type: 'PositionOptions',
          description: 'enableHighAccuracy, timeout, and maximumAge.',
          required: false,
        },
      ],
      returns: [
        { name: 'loading', type: 'boolean', description: 'True while waiting for the first position.' },
        { name: 'accuracy', type: 'number | null', description: 'Horizontal accuracy in meters.' },
        { name: 'altitude', type: 'number | null', description: 'Altitude in meters, if available.' },
        { name: 'altitudeAccuracy', type: 'number | null', description: 'Altitude accuracy in meters.' },
        { name: 'heading', type: 'number | null', description: 'Heading in degrees.' },
        { name: 'latitude', type: 'number | null', description: 'Latitude in decimal degrees.' },
        { name: 'longitude', type: 'number | null', description: 'Longitude in decimal degrees.' },
        { name: 'speed', type: 'number | null', description: 'Speed in meters per second.' },
        { name: 'timestamp', type: 'number | null', description: 'Timestamp of the last reading.' },
        { name: 'error', type: 'GeolocationPositionError | Error | null', description: 'Geolocation error, if any.' },
      ],
    },
    features: [
      'getCurrentPosition plus watchPosition',
      'Loading and error state',
      'Full coordinates object',
      'Cleans up the watch on unmount',
    ],
    tags: ['geolocation', 'gps', 'maps', 'permission'],
  },
  {
    name: 'useBattery',
    path: 'use-battery',
    description:
      'Monitor battery level, charging state, and estimated charge / discharge times via the Battery Status API.',
    category: 'Browser APIs',
    icon: '🔋',
    code: `import { useBattery } from 'kalki-ui-hooks';

function BatteryBadge() {
  const { supported, loading, level, charging } = useBattery();

  if (!supported || loading || level === null) return null;

  return (
    <p>
      {Math.round(level * 100)}% {charging ? 'charging' : ''}
    </p>
  );
}`,
    usage:
      'supported is false when navigator.getBattery is missing (common in Firefox and Safari) or rejects. loading is true until the battery manager resolves. level is 0–1. chargingTime and dischargingTime are seconds, or may be Infinity. Event listeners keep values current and unmount cancellation prevents leaks. Always check supported before showing UI — this API is Chromium-oriented.',
    examples: [
      {
        title: 'Percent badge',
        description: 'Hide the UI when the API is unavailable.',
        code: `const { supported, level, charging } = useBattery();
if (!supported || level === null) return null;`,
      },
      {
        title: 'Warn on low battery',
        description: 'Prompt the user to save work.',
        code: `const { level, charging } = useBattery();
const low = level !== null && level < 0.15 && !charging;`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'supported', type: 'boolean', description: 'Whether the Battery Status API is available.' },
        { name: 'loading', type: 'boolean', description: 'True while the battery manager is loading.' },
        { name: 'charging', type: 'boolean', description: 'Whether the device is charging.' },
        { name: 'chargingTime', type: 'number | null', description: 'Seconds until the battery is fully charged.' },
        { name: 'dischargingTime', type: 'number | null', description: 'Seconds until the battery is empty.' },
        { name: 'level', type: 'number | null', description: 'Battery level from 0 to 1.' },
      ],
    },
    features: ['Level and charging state', 'supported flag for unsupported browsers', 'Live battery events'],
    tags: ['battery', 'charging', 'level', 'chromium'],
  },
  {
    name: 'usePermission',
    path: 'use-permission',
    description: 'Query a Permissions API name such as "notifications" or "geolocation" and keep the state in sync.',
    category: 'Browser APIs',
    icon: '🔐',
    code: `import { usePermission } from 'kalki-ui-hooks';

function NotifyGate() {
  const { state, loading, query } = usePermission('notifications');

  return (
    <p>
      Notifications: {loading ? 'checking…' : state}
      <button onClick={() => void query()}>Recheck</button>
    </p>
  );
}`,
    usage:
      'state is PermissionState ("granted" | "denied" | "prompt") or "unsupported" when the Permissions API cannot query that name. The hook subscribes to PermissionStatus change events. query() re-runs the check. This hook does not request permission — pair it with the relevant API (Notification.requestPermission, getCurrentPosition, etc.).',
    examples: [
      {
        title: 'Read notification permission',
        description: 'Render clear guidance for granted, denied, prompt, and unsupported states.',
        code: `function NotificationPermissionBanner() {
  const { state, loading } = usePermission('notifications');

  if (loading || state === 'granted') return null;
  if (state === 'unsupported') return <p>Notifications are not supported in this browser.</p>;
  return <p>{state === 'denied' ? 'Enable notifications in browser settings.' : 'Allow notifications for alerts.'}</p>;
}`,
      },
      {
        title: 'Geolocation gate',
        description: 'Explain why you need location before calling the API.',
        code: `function NearbyButton() {
  const { state, query } = usePermission('geolocation');

  if (state === 'denied') return <p>Location access is blocked.</p>;
  return <button onClick={() => void query()}>Check location access ({state})</button>;
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'name',
          type: 'PermissionName | string',
          description: 'Permission name, for example "notifications" or "geolocation".',
          required: true,
        },
      ],
      returns: [
        {
          name: 'state',
          type: 'PermissionState | "unsupported"',
          description: 'Current permission state, or unsupported.',
        },
        { name: 'loading', type: 'boolean', description: 'True while querying the permission.' },
        {
          name: 'query',
          type: '() => Promise<PermissionState | "unsupported">',
          description: 'Re-query the permission.',
        },
      ],
    },
    features: ['Live PermissionStatus changes', 'unsupported fallback', 'Manual query helper'],
    tags: ['permission', 'notifications', 'geolocation', 'privacy'],
  },
  {
    name: 'usePageVisibility',
    path: 'use-page-visibility',
    description:
      'Return true when the document is visible. Updates when the user switches tabs or minimizes the window.',
    category: 'Browser APIs',
    icon: '👁️',
    code: `import { useInterval, usePageVisibility } from 'kalki-ui-hooks';

function Ticker() {
  const visible = usePageVisibility();
  useInterval(tick, visible ? 1000 : null);
  return <p>{visible ? 'Live' : 'Paused'}</p>;
}`,
    usage:
      'Reads document.visibilityState === "visible" and listens to visibilitychange. Use it to pause animations, polling, and WebSockets in background tabs. Defaults to true during SSR.',
    examples: [
      {
        title: 'Pause a timer in the background',
        description: 'Pass null to useInterval while hidden.',
        code: `const visible = usePageVisibility();
useInterval(tick, visible ? 1000 : null);`,
      },
      {
        title: 'Mark a chat as unread',
        description: 'Only increment badges when the tab is hidden.',
        code: `const visible = usePageVisibility();
if (!visible) setUnread((n) => n + 1);`,
      },
    ],
    api: {
      parameters: [],
      returns: [{ name: 'visible', type: 'boolean', description: 'True when document.visibilityState is visible.' }],
    },
    features: ['Tab visibility without extra libraries', 'SSR-safe default of true', 'Pairs with timers and sockets'],
    tags: ['visibility', 'tab', 'background', 'document'],
  },
  {
    name: 'useIdle',
    path: 'use-idle',
    description:
      'Detect when the user has been inactive for a timeout. Activity is inferred from mouse, keyboard, touch, scroll, and wheel events.',
    category: 'Browser APIs',
    icon: '😴',
    code: `import { useIdle } from 'kalki-ui-hooks';

function Screensaver() {
  const idle = useIdle(10_000);
  return idle ? <p>Are you still there?</p> : null;
}`,
    usage:
      'idle becomes true after ms milliseconds (default 60_000) without activity. Any of the default events — mousemove, mousedown, keydown, touchstart, scroll, wheel — reset the timer. Pass a custom events array to listen to a subset; inline arrays do not reset the timer on re-render. Use it for session warnings, screensavers, or pausing expensive work.',
    examples: [
      {
        title: 'Idle after 10 seconds',
        description: 'Show a prompt when the user steps away.',
        code: `function SessionWarning() {
  const idle = useIdle(10_000);
  if (!idle) return null;

  return <div role="status">Are you still there? Move your mouse to stay active.</div>;
}`,
      },
      {
        title: 'Custom activity events',
        description: 'Ignore scroll and only count pointer and keyboard.',
        code: `function FocusedIdleBanner() {
  const idle = useIdle(30_000, ['mousemove', 'keydown', 'touchstart']);
  return <p>Status: {idle ? 'Away' : 'Active'}</p>;
}`,
      },
    ],
    api: {
      parameters: [
        {
          name: 'ms',
          type: 'number',
          description: 'Idle timeout in milliseconds.',
          required: false,
          default: '60000',
        },
        {
          name: 'events',
          type: 'readonly string[]',
          description: 'DOM events that count as activity.',
          required: false,
          default: "['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel']",
        },
      ],
      returns: [{ name: 'idle', type: 'boolean', description: 'True when the user has been idle for ms.' }],
    },
    features: ['Configurable timeout', 'Custom activity events', 'Passive listeners'],
    tags: ['idle', 'inactivity', 'session', 'timeout'],
  },
  {
    name: 'useFullscreen',
    path: 'use-fullscreen',
    description:
      'Enter, exit, and toggle fullscreen on an element. Includes a webkit fallback and an isFullscreen flag.',
    category: 'Browser APIs',
    icon: '🖥️',
    code: `import { useFullscreen } from 'kalki-ui-hooks';

function Player() {
  const { ref, isFullscreen, toggle } = useFullscreen<HTMLDivElement>();

  return (
    <div ref={ref}>
      <video src="/demo.mp4" />
      <button onClick={() => void toggle()}>
        {isFullscreen ? 'Exit' : 'Fullscreen'}
      </button>
    </div>
  );
}`,
    usage:
      'Attach the callback ref to the node you want to present (a player, image, or the page root). enter(), exit(), and toggle() are async. isFullscreen syncs immediately when the node attaches and is true only when that element is the fullscreen element. toggle() checks the live document fullscreen element. Listens to fullscreenchange and webkitfullscreenchange. Browsers typically require a user gesture to enter fullscreen.',
    examples: [
      {
        title: 'Toggle a player',
        description: 'Fullscreen the wrapper, not only the video.',
        code: `const { ref, isFullscreen, toggle } = useFullscreen<HTMLDivElement>();`,
      },
      {
        title: 'Separate enter and exit',
        description: 'Bind to distinct controls.',
        code: `const { ref, enter, exit } = useFullscreen<HTMLDivElement>();
<button onClick={() => void enter()}>Enter</button>
<button onClick={() => void exit()}>Exit</button>`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'ref', type: 'RefCallback<T>', description: 'Callback ref for the element to present fullscreen.' },
        { name: 'isFullscreen', type: 'boolean', description: 'Whether that element is currently fullscreen.' },
        { name: 'enter', type: '() => Promise<void>', description: 'Enter fullscreen.' },
        { name: 'exit', type: '() => Promise<void>', description: 'Exit fullscreen.' },
        { name: 'toggle', type: '() => Promise<void>', description: 'Toggle fullscreen.' },
      ],
    },
    features: ['enter, exit, and toggle', 'webkit prefix fallback', 'Tracks the attached element only'],
    tags: ['fullscreen', 'video', 'player', 'webkit'],
  },
  {
    name: 'useNotification',
    path: 'use-notification',
    description:
      'Request notification permission and show desktop notifications. Reports unsupported when the API is missing.',
    category: 'Browser APIs',
    icon: '🔔',
    code: `import { useNotification } from 'kalki-ui-hooks';

function RemindButton() {
  const { permission, requestPermission, notify } = useNotification();

  return (
    <button
      onClick={async () => {
        if (permission !== 'granted') await requestPermission();
        notify('Reminder', { body: 'Time to stretch' });
      }}
    >
      Notify me
    </button>
  );
}`,
    usage:
      'permission is NotificationPermission or "unsupported". requestPermission() prompts the user and stores the result. notify(title, options?) checks the live Notification.permission value, so calling `await requestPermission(); notify(...)` inside the same click handler works immediately without waiting for a re-render. Returns null if permission is not granted. Call requestPermission from a user gesture.',
    examples: [
      {
        title: 'Request then notify',
        description: 'Ask for permission on click, then show a notification.',
        code: `const { permission, requestPermission, notify } = useNotification();

if (permission !== 'granted') await requestPermission();
notify('Done', { body: 'Export finished' });`,
      },
      {
        title: 'Hide on unsupported browsers',
        description: 'Skip the control when Notification is missing.',
        code: `const { permission } = useNotification();
if (permission === 'unsupported') return null;`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        {
          name: 'permission',
          type: 'NotificationPermission | "unsupported"',
          description: 'Current notification permission, or unsupported.',
        },
        {
          name: 'requestPermission',
          type: '() => Promise<NotificationPermission | "unsupported">',
          description: 'Request notification permission from the user.',
        },
        {
          name: 'notify',
          type: '(title: string, options?: NotificationOptions) => Notification | null',
          description: 'Show a notification if permission is granted.',
        },
      ],
    },
    features: ['Permission request helper', 'notify returns null if blocked', 'unsupported fallback'],
    tags: ['notification', 'permission', 'desktop', 'alert'],
  },
  {
    name: 'useShare',
    path: 'use-share',
    description:
      'Share a title, text, or URL with the native Web Share API. Exposes an isSupported flag for fallback UI.',
    category: 'Browser APIs',
    icon: '📤',
    code: `import { useShare } from 'kalki-ui-hooks';

function ShareButton() {
  const { isSupported, share } = useShare();

  if (!isSupported) return null;

  return (
    <button
      onClick={() =>
        void share({ title: 'Kalki UI', url: window.location.href })
      }
    >
      Share
    </button>
  );
}`,
    usage:
      'isSupported is true when navigator.share exists (typically mobile browsers and some desktop Chromium). share(data) returns true after a successful share and false if the API is missing or the user cancels. Pass ShareData: title, text, url, and files where supported. Provide a fallback such as useClipboard when isSupported is false.',
    examples: [
      {
        title: 'Native share sheet',
        description: 'Hide the button when the API is missing.',
        code: `const { isSupported, share } = useShare();
if (!isSupported) return null;
share({ title: 'Article', url });`,
      },
      {
        title: 'Clipboard fallback',
        description: 'Copy the URL when Web Share is unavailable.',
        code: `const { isSupported, share } = useShare();
const { copy } = useClipboard();

const onShare = () => {
  if (isSupported) void share({ url });
  else void copy(url);
};`,
      },
    ],
    api: {
      parameters: [],
      returns: [
        { name: 'isSupported', type: 'boolean', description: 'Whether the Web Share API is available.' },
        {
          name: 'share',
          type: '(data: ShareData) => Promise<boolean>',
          description: 'Share the payload; returns false if unavailable or cancelled.',
        },
      ],
    },
    features: ['isSupported for fallbacks', 'Returns false on cancel', 'ShareData title, text, url, files'],
    tags: ['share', 'web-share', 'mobile', 'clipboard'],
  },
];
