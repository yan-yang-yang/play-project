export interface AdminTokenPayload {
  sub: string;
  username: string;
  role: string;
  exp: number;
}

export interface ClientRequestMeta {
  requestId?: string;
  ip?: string;
  headers: Record<string, string | string[] | undefined>;
}

export interface AdminSessionUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  role: string;
  avatarUrl: string | null;
  status: string;
}
