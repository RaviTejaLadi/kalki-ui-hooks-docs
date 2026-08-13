import { Breadcrumb, BreadcrumbItem } from 'kalki-ui';

const BreadcrumbNavigation = ({ name }: { name: string }) => {
  return (
    <Breadcrumb separator="slash" size="sm" className="mb-6">
      <BreadcrumbItem to="/">Home</BreadcrumbItem>
      <BreadcrumbItem to="/hooks">Hooks</BreadcrumbItem>
      <BreadcrumbItem active>{name}</BreadcrumbItem>
    </Breadcrumb>
  );
};

export default BreadcrumbNavigation;
