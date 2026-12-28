import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Box, Button, ButtonIcon, ButtonText, Drawer, DrawerBody, DrawerHeader, DrawerTitle } from 'kalki-ui';
import { HooksSidebar } from './HooksSidebar';

export default function HooksLayout() {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <Box display="flex" className="min-h-[calc(100vh-3.5rem)] w-full overflow-x-clip">
      <aside className="fixed top-14 left-0 z-30 hidden h-[calc(100vh-3.5rem)] w-[20rem] border-r border-border/60 bg-background md:block">
        <HooksSidebar className="h-full" />
      </aside>

      <Box className="ml-0 w-full min-w-0 flex-1 overflow-x-clip md:ml-[20rem]">
        <Box
          display="flex"
          alignItems="center"
          gap={2}
          className="sticky top-14 z-20 border-b border-border/60 bg-background/95 px-4 py-2 backdrop-blur md:hidden"
        >
          <Button variant="outline" size="xs" aria-label="Open hooks menu" onClick={() => setMobileNavOpen(true)}>
            <ButtonIcon>
              <Menu className="size-4" />
            </ButtonIcon>
            <ButtonText className="text-xs">Hooks</ButtonText>
          </Button>
          <Drawer
            isOpen={mobileNavOpen}
            onClose={() => setMobileNavOpen(false)}
            position="left"
            width="20rem"
            className="bg-card"
          >
            <DrawerHeader closeButton onClose={() => setMobileNavOpen(false)}>
              <DrawerTitle className="text-sm">Hooks</DrawerTitle>
            </DrawerHeader>
            <DrawerBody className="p-0">
              <HooksSidebar className="h-[calc(100vh-4rem)]" onNavigate={() => setMobileNavOpen(false)} />
            </DrawerBody>
          </Drawer>
        </Box>
        <Box className="py-4 pb-20 md:py-6 md:pb-24">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
