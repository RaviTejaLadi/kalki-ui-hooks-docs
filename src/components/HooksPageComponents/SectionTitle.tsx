import type { ElementType, ReactNode } from 'react';

const SectionTitle = ({ icon: Icon, children }: { icon: ElementType; children: ReactNode }) => (
  <div className="flex items-center gap-2">
    <Icon className="h-4 w-4 text-primary" />
    <h2 className="text-xl font-semibold tracking-tight">{children}</h2>
  </div>
);

export default SectionTitle;
