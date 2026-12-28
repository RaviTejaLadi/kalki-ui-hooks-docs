import { Box, Stack, Text } from 'kalki-ui';

const Logo = () => {
  return (
    <Stack direction="row" alignItems="center" spacing={10}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        className="h-7 w-7 shrink-0 rounded-md bg-foreground text-background"
        aria-hidden
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9Z" strokeLinejoin="round" />
          <path d="M12 12v8M12 12 4 8.5M12 12l8-3.5" strokeLinecap="round" />
        </svg>
      </Box>
      <Stack direction="column" className="leading-none">
        <Text size="sm" strong className="leading-none tracking-tight text-foreground">
          Kalki UI
        </Text>
        <Text
          variant="secondary"
          size="xs"
          className="mt-0.5 text-[0.6rem] font-medium uppercase leading-none tracking-[0.14em]"
        >
          Hooks
        </Text>
      </Stack>
    </Stack>
  );
};

export default Logo;
