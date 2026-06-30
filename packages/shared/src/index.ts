export enum UserRole {
  User = "user",
  Player = "player",
  Admin = "admin"
}

export enum OrderStatus {
  PendingPayment = "pending_payment",
  Paid = "paid",
  Accepted = "accepted",
  InService = "in_service",
  Completed = "completed",
  Cancelled = "cancelled",
  Refunding = "refunding",
  Refunded = "refunded",
  Disputed = "disputed"
}

export enum PaymentStatus {
  Pending = "pending",
  Paid = "paid",
  Failed = "failed",
  Refunded = "refunded"
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  requestId?: string;
}
