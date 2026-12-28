import { Box, DotSeparator, Link, Stack, Text } from 'kalki-ui';
import Logo from '../TopBar/Logo';
import { AUTHOR_URL, GITHUB_URL } from '@/lib/site';

const Footer = () => {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <Box className="container flex flex-col gap-8 pt-10 pb-20 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
        <Link to="/" className="inline-flex items-center hover:no-underline" aria-label="Kalki UI Hooks">
          <Logo />
        </Link>

        <nav aria-label="Footer">
          <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={12} className="text-sm">
            <Link to="/hooks" variant="subtle" size="md">
              Hooks
            </Link>
            <DotSeparator />
            <Link to={GITHUB_URL} target="_blank" variant="subtle" size="md">
              GitHub
            </Link>
          </Stack>
        </nav>

        <Text variant="secondary" size="xs">
          Designed and developed by{' '}
          <Link
            to={AUTHOR_URL}
            target="_blank"
            size="sm"
            className="font-medium text-foreground transition-colors hover:text-primary hover:no-underline"
            aria-label="Ravi Teja Ladi"
          >
            Ravi Teja Ladi
          </Link>
        </Text>
      </Box>
    </footer>
  );
};

export default Footer;
