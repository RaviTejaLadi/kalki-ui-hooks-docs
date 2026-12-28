import { Badge, Box, Heading, Paragraph, Stack, UnOrderedList, UnOrderedListItem } from 'kalki-ui';
import { getCategoryBadgeVariant } from '@/lib/site';

interface HeaderSectionProps {
  name: string;
  description: string;
  category: string;
  features?: string[];
}

const HeaderSection = ({ name, category, description, features }: HeaderSectionProps) => {
  return (
    <Box className="mb-8 space-y-4">
      <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={12}>
        <Heading as="h1" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {name}
        </Heading>
        <Badge variant={getCategoryBadgeVariant(category)} size="sm" pill>
          {category}
        </Badge>
      </Stack>
      <Paragraph size="lg" className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        {description}
      </Paragraph>
      {features && features.length > 0 ? (
        <UnOrderedList type="none" className="flex max-w-3xl flex-wrap gap-2 space-y-0 pl-0">
          {features.map((feature) => (
            <UnOrderedListItem key={feature}>
              <Badge variant="light" size="sm" pill className="border border-border/70 bg-muted/40 font-normal">
                {feature}
              </Badge>
            </UnOrderedListItem>
          ))}
        </UnOrderedList>
      ) : null}
    </Box>
  );
};

export default HeaderSection;
