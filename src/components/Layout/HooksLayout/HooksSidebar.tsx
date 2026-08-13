import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { hooksData, getAllCategories } from '../../../data/hooksData';
import { Badge } from 'kalki-ui';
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
      })),
    };
  });
};

const hooksByCategory = generateHooksByCategory();

const searchInputClassName =
  'w-full max-w-full h-8 rounded-md border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring';

export function HooksSidebar({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredCategories = React.useMemo(() => {
    if (!searchQuery.trim()) return hooksByCategory;
    const query = searchQuery.toLowerCase();
    return hooksByCategory
      .map((categoryData) => ({
        ...categoryData,
        hooks: categoryData.hooks.filter((hook) => hook.title.toLowerCase().includes(query)),
      }))
      .filter((categoryData) => categoryData.hooks.length > 0);
  }, [searchQuery]);

  const totalHooks = hooksByCategory.reduce((sum, cat) => sum + cat.hooks.length, 0);

  return (
    <div className={cn('flex h-full flex-col overflow-hidden bg-background', className)}>
      <div className="border-b border-border/60 p-4">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {totalHooks} hooks
        </p>
        <input
          type="search"
          placeholder="Search hooks..."
          className={searchInputClassName}
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          aria-label="Search hooks"
        />
      </div>
      <nav className="flex-1 overflow-y-auto p-3">
        {filteredCategories.map((categoryData) => (
          <div key={categoryData.category} className="mb-4">
            <div className="mb-1.5 flex items-center justify-between px-2">
              <p className="text-xs font-semibold text-foreground">{categoryData.category}</p>
              <Badge variant={getCategoryBadgeVariant(categoryData.category)} size="sm" pill className="m-0">
                {categoryData.hooks.length}
              </Badge>
            </div>
            <ul className="space-y-0.5">
              {categoryData.hooks.map((hook) => {
                const isActive = location.pathname === hook.url;
                return (
                  <li key={hook.title}>
                    <Link
                      to={hook.url}
                      onClick={onNavigate}
                      className={cn(
                        'block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground',
                        isActive && 'border border-border bg-muted font-medium text-foreground shadow-none'
                      )}
                    >
                      {hook.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}
