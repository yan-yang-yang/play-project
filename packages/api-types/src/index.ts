import type { OrderStatus, PaymentStatus } from "@play/shared";

export interface HomeSummary {
  bannerCount: number;
  recommendedPlayerCount: number;
}

export interface OrderDTO {
  id: string;
  orderNo: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  amount: number;
  createdAt: string;
}
