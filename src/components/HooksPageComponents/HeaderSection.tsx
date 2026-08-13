import { Tag } from 'lucide-react';
import { Badge } from 'kalki-ui';
import { getCategoryBadgeVariant } from '@/lib/site';

interface HeaderSectionProps {
  name: string;
  description: string;
  category: string;
  tags?: string[];
}

const HeaderSection = ({ name, category, description, tags }: HeaderSectionProps) => {
  return (
    <div className="mb-10 space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{name}</h1>
          <Badge variant={getCategoryBadgeVariant(category)} size="sm" pill>
            {category}
          </Badge>
        </div>
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      </div>
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" size="sm" className="m-0">
              <Tag className="mr-1 h-3 w-3" />
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default HeaderSection;
