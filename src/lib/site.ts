export const GITHUB_URL = 'https://github.com/kalki-ui/kalki-ui-hooks';
export const PARENT_SITE_URL = 'https://kalki-ui.vercel.app/';
export const AUTHOR_URL = 'https://ravitejaladi.vercel.app/';
export const PACKAGE_NAME = 'kalki-ui-hooks';

export type CategoryBadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'info'
  | 'help'
  | 'light'
  | 'outline';

export const getCategoryBadgeVariant = (category: string): CategoryBadgeVariant => {
  switch (category) {
    case 'State Management':
      return 'primary';
    case 'Performance':
      return 'success';
    case 'DOM Events':
      return 'warning';
    case 'Responsive':
      return 'help';
    case 'Network':
      return 'secondary';
    case 'Timers':
      return 'info';
    case 'Animation':
      return 'help';
    case 'Forms':
      return 'warning';
    case 'Utility':
      return 'light';
    case 'Browser APIs':
      return 'secondary';
    case 'Storage':
      return 'primary';
    case 'Development':
      return 'outline';
    default:
      return 'outline';
  }
};
