import React from 'react';
import { Spinner } from 'kalki-ui';

const Loading: React.FC = () => {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center bg-background">
      <div className="space-y-3 text-center">
        <Spinner size="lg" variant="primary" className="mx-auto" />
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    </div>
  );
};

export default Loading;
