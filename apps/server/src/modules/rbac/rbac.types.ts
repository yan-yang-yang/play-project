export interface AdminMenuNode {
  name: string;
  title: string;
  path: string;
  component: string | null;
  icon: string | null;
  permission: string | null;
  children: AdminMenuNode[];
}
