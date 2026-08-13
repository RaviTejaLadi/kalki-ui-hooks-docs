import { Badge } from 'kalki-ui';
import { getCategoryBadgeVariant } from '@/lib/site';

interface HeaderSectionProps {
  name: string;
  description: string;
  category: string;
  features?: string[];
}

const HeaderSection = ({ name, category, description, features }: HeaderSectionProps) => {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{name}</h1>
        <Badge variant={getCategoryBadgeVariant(category)} size="sm" pill>
          {category}
        </Badge>
      </div>
      <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      {features && features.length > 0 ? (
        <ul className="flex max-w-3xl flex-wrap gap-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground"
            >
              {feature}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default HeaderSection;
