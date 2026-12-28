import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Github, Menu } from 'lucide-react';
import {
  Button,
  ButtonIcon,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
  Link,
  LinkButton,
  LinkIcon,
  Stack,
} from 'kalki-ui';
import { cn } from '@/lib/utils';
import { GITHUB_URL, PARENT_SITE_URL } from '@/lib/site';
import Logo from './Logo';
import { ThemeToggle } from './ThemeToggle';

const menu = [
  { title: 'Hooks', url: '/hooks' },
  { title: 'Components', url: PARENT_SITE_URL, external: true },
];

const TopBar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 flex h-14 w-full items-center justify-between border-b border-border/70 bg-background/80 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 sm:px-6 lg:px-10">
      <nav className="hidden w-full items-center justify-between gap-6 lg:flex">
        <Stack direction="row" alignItems="center" spacing={32}>
          <Link to="/" className="w-auto shrink-0 hover:no-underline" aria-label="Kalki UI Hooks">
            <Logo />
          </Link>
          <Stack direction="row" alignItems="center" spacing={2}>
            {menu.map((item) => {
              const isActive = !item.external && location.pathname.startsWith(item.url);
              const className = cn(
                'inline-flex h-8 items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground hover:no-underline',
                isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
              );

              return (
                <Link
                  key={item.title}
                  to={item.url}
                  target={item.external ? '_blank' : undefined}
                  variant="subtle"
                  className={className}
                >
                  {item.title}
                </Link>
              );
            })}
          </Stack>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={6}>
          <ThemeToggle />
          <LinkButton to={GITHUB_URL} target="_blank" variant="ghost" size="xs" aria-label="View source code">
            <LinkIcon>
              <Github className="h-4 w-4" />
            </LinkIcon>
          </LinkButton>
        </Stack>
      </nav>

      <Stack direction="row" alignItems="center" justifyContent="between" className="w-full lg:hidden">
        <Link to="/" className="w-auto shrink-0 hover:no-underline" aria-label="Kalki UI Hooks">
          <Logo />
        </Link>
        <Stack direction="row" alignItems="center" spacing={6}>
          <ThemeToggle />
          <LinkButton to={GITHUB_URL} target="_blank" variant="ghost" size="xs" aria-label="View source code">
            <LinkIcon>
              <Github className="h-4 w-4" />
            </LinkIcon>
          </LinkButton>
          <Button variant="outline" size="xs" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <ButtonIcon>
              <Menu className="size-4" />
            </ButtonIcon>
          </Button>
        </Stack>
      </Stack>

      <Drawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        position="left"
        width="16rem"
        className="bg-card"
      >
        <DrawerHeader closeButton onClose={() => setMobileOpen(false)}>
          <DrawerTitle>
            <Logo />
          </DrawerTitle>
        </DrawerHeader>
        <DrawerBody className="flex flex-col gap-1 p-4">
          {menu.map((item) => {
            const className =
              'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground hover:no-underline';
            return (
              <Link
                key={item.title}
                to={item.url}
                target={item.external ? '_blank' : undefined}
                variant="subtle"
                className={className}
                onClick={() => setMobileOpen(false)}
              >
                {item.title}
              </Link>
            );
          })}
        </DrawerBody>
      </Drawer>
    </header>
  );
};

export default TopBar;
