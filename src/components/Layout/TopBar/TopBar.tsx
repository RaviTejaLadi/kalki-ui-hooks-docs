import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Menu } from 'lucide-react';
import { Button, Drawer, DrawerBody, DrawerHeader, DrawerTitle } from 'kalki-ui';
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
        <div className="flex items-center gap-8">
          <Link to="/" className="w-auto shrink-0" aria-label="Kalki UI Hooks">
            <Logo />
          </Link>
          <div className="flex items-center gap-0.5">
            {menu.map((item) => {
              const isActive = !item.external && location.pathname.startsWith(item.url);
              const className = cn(
                'inline-flex h-8 items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground',
                isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
              );

              return item.external ? (
                <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer" className={className}>
                  {item.title}
                </a>
              ) : (
                <Link key={item.title} to={item.url} className={className}>
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="xs" aria-label="View source code">
              <Github className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </nav>

      <div className="flex w-full items-center justify-between lg:hidden">
        <Link to="/" className="w-auto shrink-0" aria-label="Kalki UI Hooks">
          <Logo />
        </Link>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="xs" aria-label="View source code">
              <Github className="h-4 w-4" />
            </Button>
          </a>
          <Button variant="outline" size="xs" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      <Drawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} position="left" width="16rem">
        <DrawerHeader closeButton onClose={() => setMobileOpen(false)}>
          <DrawerTitle>
            <Logo />
          </DrawerTitle>
        </DrawerHeader>
        <DrawerBody className="flex flex-col gap-1 p-4">
          {menu.map((item) => {
            const className =
              'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground';
            return item.external ? (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                onClick={() => setMobileOpen(false)}
              >
                {item.title}
              </a>
            ) : (
              <Link key={item.title} to={item.url} className={className} onClick={() => setMobileOpen(false)}>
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
