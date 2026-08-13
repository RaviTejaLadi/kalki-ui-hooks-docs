import { Badge } from 'kalki-ui';
import { getCategoryBadgeVariant } from '@/lib/site';

interface HeaderSectionProps {
  name: string;
  description: string;
  category: string;
}

const HeaderSection = ({ name, category, description }: HeaderSectionProps) => {
  return (
    <div className="mb-10 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{name}</h1>
        <Badge variant={getCategoryBadgeVariant(category)} size="sm" pill>
          {category}
        </Badge>
      </div>
      <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
    </div>
  );
};

export default HeaderSection;
