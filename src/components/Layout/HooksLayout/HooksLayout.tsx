import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button, Drawer, DrawerBody, DrawerHeader, DrawerTitle } from 'kalki-ui';
import { HooksSidebar } from './HooksSidebar';

export default function HooksLayout() {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] w-full overflow-x-hidden">
      <aside className="fixed top-14 left-0 z-30 hidden h-[calc(100vh-3.5rem)] w-[20rem] border-r border-border/60 bg-background md:block">
        <HooksSidebar className="h-full" />
      </aside>

      <main className="ml-0 w-full min-w-0 flex-1 overflow-x-hidden md:ml-[20rem]">
        <div className="sticky top-14 z-20 flex items-center gap-2 border-b border-border/60 bg-background/95 px-4 py-2 backdrop-blur md:hidden">
          <Button variant="outline" size="xs" aria-label="Open hooks menu" onClick={() => setMobileNavOpen(true)}>
            <Menu className="size-4" />
            <span className="ml-1.5 text-xs">Hooks</span>
          </Button>
          <Drawer isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} position="left" width="20rem">
            <DrawerHeader closeButton onClose={() => setMobileNavOpen(false)}>
              <DrawerTitle className="text-sm">Hooks</DrawerTitle>
            </DrawerHeader>
            <DrawerBody className="p-0">
              <HooksSidebar className="h-[calc(100vh-4rem)]" onNavigate={() => setMobileNavOpen(false)} />
            </DrawerBody>
          </Drawer>
        </div>
        <div className="py-4 md:py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
