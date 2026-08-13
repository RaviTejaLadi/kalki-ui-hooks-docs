import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from 'kalki-ui';
import { hooksData } from '../data/hooksData';
import { getCategoryBadgeVariant } from '@/lib/site';

const searchInputClassName =
  'w-full h-11 rounded-md border border-input bg-background pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring';

const HooksHomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const hooks = hooksData;

  const filteredHooks = useMemo(() => {
    if (!searchQuery.trim()) return hooks;
    const query = searchQuery.toLowerCase();
    return hooks.filter(
      (hook) =>
        hook.name.toLowerCase().includes(query) ||
        hook.description.toLowerCase().includes(query) ||
        hook.category.toLowerCase().includes(query)
    );
  }, [searchQuery, hooks]);

  const groupedHooks = useMemo(() => {
    const groups: { [key: string]: typeof hooks } = {};
    filteredHooks.forEach((hook) => {
      if (!groups[hook.category]) groups[hook.category] = [];
      groups[hook.category].push(hook);
    });
    return groups;
  }, [filteredHooks]);

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="rounded bg-primary/15 px-0.5 text-foreground">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Catalog</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">React Hooks Library</h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            A curated collection of custom React hooks. Each one is documented, typed, and organized by the problem it
            solves.
          </p>
        </div>

        <div className="docs-card rounded-xl p-4 sm:p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search hooks by name, description, or category..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className={searchInputClassName}
            />
          </div>
          {searchQuery && (
            <p className="mt-3 text-sm text-muted-foreground">
              Found {filteredHooks.length} of {hooks.length} hooks
            </p>
          )}
        </div>

        {filteredHooks.length === 0 ? (
          <Empty className="border border-dashed border-border">
            <EmptyHeader>
              <EmptyTitle>No hooks found</EmptyTitle>
              <EmptyDescription>Try a different name, description, or category.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="space-y-10">
            {Object.entries(groupedHooks).map(([category, categoryHooks]) => (
              <section key={category} className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant={getCategoryBadgeVariant(category)} size="sm" pill>
                    {category}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {categoryHooks.length} hook{categoryHooks.length !== 1 ? 's' : ''}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {categoryHooks.map((hook) => (
                    <Card
                      key={hook.path}
                      className="h-full border-border/80 shadow-none transition-shadow hover:border-primary/30 hover:shadow-sm"
                    >
                      <CardHeader>
                        <CardTitle className="text-base font-semibold tracking-tight text-foreground">
                          {highlightText(hook.name, searchQuery)}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {highlightText(hook.description, searchQuery)}
                        </p>
                      </CardContent>
                      <CardFooter className="justify-between">
                        <Badge variant={getCategoryBadgeVariant(hook.category)} size="sm" pill>
                          {hook.category}
                        </Badge>
                        <Link
                          to={`/hooks/${hook.path}`}
                          className="text-sm font-medium text-primary transition-colors hover:underline"
                        >
                          Learn more →
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HooksHomePage;
