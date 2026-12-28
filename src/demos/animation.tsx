import { useState } from 'react';
import { Box, Button } from 'kalki-ui';
import { useAnimation, useSpring } from 'kalki-ui-hooks';
import { DemoHint, DemoRow, DemoStack, DemoValue } from './ui';

export function UseAnimationDemo() {
  const { progress, isPlaying, play, pause, reset } = useAnimation({ duration: 1200 });

  return (
    <DemoStack>
      <Box className="h-2 overflow-hidden rounded-full bg-muted">
        <Box className="h-full bg-primary transition-none" style={{ width: `${progress * 100}%` }} />
      </Box>
      <DemoValue label="progress" value={progress.toFixed(2)} />
      <DemoRow>
        <Button size="sm" onClick={isPlaying ? pause : play}>
          {isPlaying ? 'Pause' : 'Play'}
        </Button>
        <Button size="sm" variant="outline" onClick={reset}>
          Reset
        </Button>
      </DemoRow>
    </DemoStack>
  );
}

export function UseSpringDemo() {
  const [target, setTarget] = useState(0);
  const value = useSpring(target);

  return (
    <DemoStack>
      <Box className="h-2 overflow-hidden rounded-full bg-muted">
        <Box className="h-full bg-primary" style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }} />
      </Box>
      <DemoValue label="target" value={target} />
      <DemoValue label="spring" value={value.toFixed(1)} />
      <DemoRow>
        <Button size="sm" variant="outline" onClick={() => setTarget(0)}>
          0
        </Button>
        <Button size="sm" variant="outline" onClick={() => setTarget(50)}>
          50
        </Button>
        <Button size="sm" variant="outline" onClick={() => setTarget(100)}>
          100
        </Button>
      </DemoRow>
      <DemoHint>The bar eases toward the target with spring physics.</DemoHint>
    </DemoStack>
  );
}
