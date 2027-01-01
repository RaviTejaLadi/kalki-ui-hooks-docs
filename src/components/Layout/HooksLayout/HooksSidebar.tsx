import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { hooksData, getAllCategories } from '../../../data/hooksData';
import {
  Badge,
  Box,
  Button,
  ButtonIcon,
  ContentScrollable,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Link,
  Stack,
  Text,
  UnOrderedList,
  UnOrderedListItem,
} from 'kalki-ui';
import { cn } from '@/lib/utils';
import { getCategoryBadgeVariant } from '@/lib/site';

const generateHooksByCategory = () => {
  const categories = getAllCategories();
  return categories.map((category) => {
    const categoryHooks = hooksData.filter((hook) => hook.category === category);
    return {
      category,
      hooks: categoryHooks.map((hook) => ({
        title: hook.name,
        url: `/hooks/${hook.path}`,
        tags: hook.tags ?? [],
      })),
    };
  });
};

const hooksByCategory = generateHooksByCategory();

const searchInputClassName =
  'w-full max-w-full h-8 rounded-md border border-input bg-background pl-8 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring';

export function HooksSidebar({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = React.useState('');
  const activeLinkRef = React.useRef<HTMLAnchorElement | null>(null);

  React.useEffect(() => {
    activeLinkRef.current?.scrollIntoView({ block: 'nearest' });
  }, [location.pathname]);

  const filteredCategories = React.useMemo(() => {
    if (!searchQuery.trim()) return hooksByCategory;
    const query = searchQuery.toLowerCase();
    return hooksByCategory
      .map((categoryData) => ({
        ...categoryData,
        hooks: categoryData.hooks.filter(
          (hook) =>
            hook.title.toLowerCase().includes(query) ||
            categoryData.category.toLowerCase().includes(query) ||
            hook.tags.some((tag) => tag.toLowerCase().includes(query))
        ),
      }))
      .filter((categoryData) => categoryData.hooks.length > 0);
  }, [searchQuery]);

  const totalHooks = hooksByCategory.reduce((sum, cat) => sum + cat.hooks.length, 0);
  const matchingHooks = filteredCategories.reduce((sum, cat) => sum + cat.hooks.length, 0);

  return (
    <Box display="flex" flexDirection="column" className={cn('h-full overflow-hidden bg-background', className)}>
      <Box className="border-b border-border/60 p-4">
        <Stack direction="row" alignItems="center" justifyContent="between" className="mb-3">
          <Text variant="secondary" size="xs" strong className="text-[11px] uppercase tracking-[0.16em]">
            {searchQuery.trim() ? `${matchingHooks} / ${totalHooks} hooks` : `${totalHooks} hooks`}
          </Text>
        </Stack>
        <Box className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Filter hooks or tags..."
            className={searchInputClassName}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Search hooks"
          />
          {searchQuery ? (
            <Button
              variant="ghost"
              size="xs"
              aria-label="Clear sidebar search"
              onClick={() => setSearchQuery('')}
              className="absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2 p-0"
            >
              <ButtonIcon>
                <X className="h-3 w-3" />
              </ButtonIcon>
            </Button>
          ) : null}
        </Box>
      </Box>
      <ContentScrollable className="flex-1 rounded-none border-0 bg-transparent p-3 shadow-none sm:p-3">
        {filteredCategories.length === 0 ? (
          <Empty className="border border-dashed border-border px-3 py-8">
            <EmptyHeader>
              <EmptyTitle className="text-sm">No matching hooks</EmptyTitle>
              <EmptyDescription className="text-xs">
                No hooks or tags match &ldquo;{searchQuery}&rdquo;.
              </EmptyDescription>
            </EmptyHeader>
            <Button size="xs" variant="outline" onClick={() => setSearchQuery('')}>
              Clear filter
            </Button>
          </Empty>
        ) : (
          <nav aria-label="Hooks navigation">
            {filteredCategories.map((categoryData) => (
              <Box key={categoryData.category} className="mb-4">
                <Stack direction="row" alignItems="center" justifyContent="between" className="mb-1.5 px-2">
                  <Text size="xs" strong className="text-foreground">
                    {categoryData.category}
                  </Text>
                  <Badge variant={getCategoryBadgeVariant(categoryData.category)} size="sm" pill className="m-0">
                    {categoryData.hooks.length}
                  </Badge>
                </Stack>
                <UnOrderedList type="none" className="space-y-0.5 pl-0">
                  {categoryData.hooks.map((hook) => {
                    const isActive = location.pathname === hook.url;
                    return (
                      <UnOrderedListItem key={hook.title}>
                        <Link
                          ref={isActive ? activeLinkRef : undefined}
                          to={hook.url}
                          variant="subtle"
                          aria-current={isActive ? 'page' : undefined}
                          onClick={onNavigate}
                          className={cn(
                            'block rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted/70 hover:text-foreground hover:no-underline',
                            isActive && 'border border-border bg-muted font-medium text-foreground shadow-none'
                          )}
                        >
                          {hook.title}
                        </Link>
                      </UnOrderedListItem>
                    );
                  })}
                </UnOrderedList>
              </Box>
            ))}
          </nav>
        )}
      </ContentScrollable>
    </Box>
  );
}
