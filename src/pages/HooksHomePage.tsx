import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  Badge,
  Box,
  Button,
  ButtonIcon,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Heading,
  Highlighter,
  Link,
  Paragraph,
  Stack,
  Text,
} from 'kalki-ui';
import { getAllCategories, hooksData } from '../data/hooksData';
import { getCategoryBadgeVariant } from '@/lib/site';

const searchInputClassName =
  'w-full h-11 rounded-md border border-input bg-background pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring';

const allCategories = getAllCategories();

const HooksHomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hooks = hooksData;
  const searchTerms = useMemo(() => (searchQuery.trim() ? [searchQuery.trim()] : []), [searchQuery]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((event.key === '/' && !isEditing) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredHooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return hooks.filter((hook) => {
      const matchesCategory = selectedCategory === 'All' || hook.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        hook.name.toLowerCase().includes(query) ||
        hook.description.toLowerCase().includes(query) ||
        hook.category.toLowerCase().includes(query) ||
        Boolean(hook.tags?.some((tag) => tag.toLowerCase().includes(query)))
      );
    });
  }, [searchQuery, selectedCategory, hooks]);

  const groupedHooks = useMemo(() => {
    const groups: { [key: string]: typeof hooks } = {};
    filteredHooks.forEach((hook) => {
      if (!groups[hook.category]) groups[hook.category] = [];
      groups[hook.category].push(hook);
    });
    return groups;
  }, [filteredHooks]);

  const hasFilters = Boolean(searchQuery.trim()) || selectedCategory !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <Box className="px-4 sm:px-6 lg:px-8">
      <Box className="mx-auto max-w-6xl space-y-8">
        <Box className="max-w-2xl space-y-3">
          <Badge variant="primary" size="sm" pill className="text-[11px] uppercase tracking-[0.16em]">
            Catalog
          </Badge>
          <Heading as="h1" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            React Hooks Library
          </Heading>
          <Paragraph className="text-base leading-relaxed text-muted-foreground">
            A curated collection of {hooks.length} custom React hooks. Each one is documented, typed, interactive, and
            organized by the problem it solves.
          </Paragraph>
        </Box>

        <Card className="border-border/70 shadow-sm">
          <CardContent className="space-y-4 p-4 sm:p-5">
            <Box className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search hooks by name, description, category, or tag... (/)"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className={searchInputClassName}
                aria-label="Search hooks catalog"
              />
              {searchQuery ? (
                <Button
                  variant="ghost"
                  size="xs"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <ButtonIcon>
                    <X className="h-3.5 w-3.5" />
                  </ButtonIcon>
                </Button>
              ) : null}
            </Box>

            <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={8}>
              <Button
                size="xs"
                rounded
                variant={selectedCategory === 'All' ? 'primary' : 'outline'}
                onClick={() => setSelectedCategory('All')}
              >
                All ({hooks.length})
              </Button>
              {allCategories.map((category) => (
                <Button
                  key={category}
                  size="xs"
                  rounded
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </Stack>

            {hasFilters ? (
              <Stack direction="row" alignItems="center" justifyContent="between" flexWrap="wrap" spacing={8}>
                <Text variant="secondary" size="sm">
                  Showing {filteredHooks.length} of {hooks.length} hooks
                </Text>
                <Button variant="ghost" size="xs" onClick={clearFilters}>
                  Clear filters
                </Button>
              </Stack>
            ) : null}
          </CardContent>
        </Card>

        {filteredHooks.length === 0 ? (
          <Empty className="border border-dashed border-border">
            <EmptyHeader>
              <EmptyTitle>No hooks found</EmptyTitle>
              <EmptyDescription>Try a different name, description, category, or tag.</EmptyDescription>
            </EmptyHeader>
            <Button size="sm" variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </Empty>
        ) : (
          <Box className="space-y-10">
            {Object.entries(groupedHooks).map(([category, categoryHooks]) => (
              <Box key={category} className="space-y-4">
                <Stack direction="row" alignItems="center" spacing={12}>
                  <Badge variant={getCategoryBadgeVariant(category)} size="sm" pill>
                    {category}
                  </Badge>
                  <Text variant="secondary" size="sm">
                    {categoryHooks.length} hook{categoryHooks.length !== 1 ? 's' : ''}
                  </Text>
                </Stack>

                <Box className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {categoryHooks.map((hook) => (
                    <Card
                      key={hook.path}
                      className="h-full border-border/80 shadow-none transition-shadow hover:border-primary/30 hover:shadow-sm"
                    >
                      <CardHeader>
                        <CardTitle className="text-base font-semibold tracking-tight text-foreground">
                          <Highlighter
                            highlightText={searchTerms}
                            variant="underline"
                            colorsList={['#2563eb']}
                            className="leading-snug text-foreground"
                          >
                            {hook.name}
                          </Highlighter>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Highlighter
                          highlightText={searchTerms}
                          variant="underline"
                          colorsList={['#2563eb']}
                          className="text-sm leading-relaxed text-muted-foreground"
                        >
                          {hook.description}
                        </Highlighter>
                      </CardContent>
                      <CardFooter className="justify-between">
                        <Badge variant={getCategoryBadgeVariant(hook.category)} size="sm" pill>
                          {hook.category}
                        </Badge>
                        <Link to={`/hooks/${hook.path}`} size="md" className="font-medium">
                          Learn more →
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default HooksHomePage;
