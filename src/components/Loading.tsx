import React from 'react';
import { Box, Spinner, Stack, Text } from 'kalki-ui';

const Loading: React.FC = () => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      className="min-h-[calc(100vh-3.5rem)] bg-background"
    >
      <Stack direction="column" alignItems="center" spacing={12} className="text-center">
        <Spinner size="lg" variant="primary" />
        <Text variant="secondary" size="sm">
          Loading…
        </Text>
      </Stack>
    </Box>
  );
};

export default Loading;
