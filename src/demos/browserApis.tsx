import { Button } from 'kalki-ui';
import {
  useBattery,
  useFullscreen,
  useGeolocation,
  useIdle,
  useNotification,
  usePageVisibility,
  usePermission,
  useShare,
} from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue, bindRef } from './ui';

export function UseGeolocationDemo() {
  const { loading, latitude, longitude, accuracy, error } = useGeolocation();

  return (
    <DemoStack>
      <DemoValue label="loading" value={loading ? 'true' : 'false'} />
      <DemoValue label="latitude" value={latitude ?? '—'} />
      <DemoValue label="longitude" value={longitude ?? '—'} />
      <DemoValue label="accuracy" value={accuracy != null ? `${Math.round(accuracy)}m` : '—'} />
      {error ? <DemoHint>{error.message}</DemoHint> : <DemoHint>The browser may ask for location permission.</DemoHint>}
    </DemoStack>
  );
}

export function UseBatteryDemo() {
  const { supported, loading, level, charging } = useBattery();

  if (!supported) {
    return <DemoHint>Battery Status API is not available in this browser.</DemoHint>;
  }

  return (
    <DemoStack>
      <DemoValue label="loading" value={loading ? 'true' : 'false'} />
      <DemoValue label="level" value={level == null ? '—' : `${Math.round(level * 100)}%`} />
      <DemoValue label="charging" value={charging ? 'true' : 'false'} />
    </DemoStack>
  );
}

export function UsePermissionDemo() {
  const { state, loading, query } = usePermission('notifications');

  return (
    <DemoStack>
      <DemoValue label="notifications" value={loading ? 'checking…' : state} />
      <Button size="sm" variant="outline" onClick={() => void query()}>
        Recheck
      </Button>
    </DemoStack>
  );
}

export function UsePageVisibilityDemo() {
  const visible = usePageVisibility();

  return (
    <DemoStack>
      <DemoValue label="visible" value={visible ? 'true' : 'false'} />
      <DemoHint>Switch to another tab and back — the flag updates.</DemoHint>
    </DemoStack>
  );
}

export function UseIdleDemo() {
  const idle = useIdle(4000);

  return (
    <DemoStack>
      <DemoValue label="idle (4s)" value={idle ? 'true' : 'false'} />
      <DemoHint>Stop moving the mouse and typing to become idle.</DemoHint>
    </DemoStack>
  );
}

export function UseFullscreenDemo() {
  const { ref, isFullscreen, toggle } = useFullscreen<HTMLDivElement>();

  return (
    <div ref={bindRef(ref)} className="space-y-3 rounded-md border border-border bg-background p-4">
      <DemoValue label="isFullscreen" value={isFullscreen ? 'true' : 'false'} />
      <Button size="sm" onClick={() => void toggle()}>
        {isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      </Button>
    </div>
  );
}

export function UseNotificationDemo() {
  const { permission, requestPermission, notify } = useNotification();

  return (
    <DemoStack>
      <DemoValue label="permission" value={permission} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => void requestPermission()}>
          Request permission
        </Button>
        <Button
          size="sm"
          onClick={() => notify('Kalki UI Hooks', { body: 'Live demo notification' })}
          disabled={permission !== 'granted'}
        >
          Notify
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseShareDemo() {
  const { isSupported, share } = useShare();

  if (!isSupported) {
    return <DemoHint>Web Share API is not available here. Try a mobile browser.</DemoHint>;
  }

  return (
    <Button
      size="sm"
      onClick={() =>
        void share({
          title: 'Kalki UI Hooks',
          url: window.location.href,
        })
      }
    >
      Share this page
    </Button>
  );
}
