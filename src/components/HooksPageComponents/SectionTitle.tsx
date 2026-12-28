import type { ElementType, ReactNode } from 'react';
import { Heading, Stack } from 'kalki-ui';

const SectionTitle = ({ icon: Icon, children }: { icon: ElementType; children: ReactNode }) => (
  <Stack direction="row" alignItems="center" spacing={8}>
    <Icon className="h-4 w-4 text-primary" />
    <Heading as="h2" className="text-xl font-semibold tracking-tight sm:text-xl md:text-xl">
      {children}
    </Heading>
  </Stack>
);

export default SectionTitle;
