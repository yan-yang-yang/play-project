export interface AppMenuItem {
  path: string;
  title: string;
  icon?: string;
  permission?: string;
  children?: AppMenuItem[];
}
