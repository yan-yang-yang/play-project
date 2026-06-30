export interface CurrentAdmin {
  id: string;
  username: string;
  displayName: string;
  status: string;
  legacyRole: string;
  roles: string[];
  permissions: string[];
}

export interface AdminRequest {
  headers: Record<string, string | string[] | undefined>;
  admin?: CurrentAdmin;
}
