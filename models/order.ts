import { PAYMENT_STATUS } from "@/enums/paymentStatus"

export interface IOrder {
  id: 299895,
  amount_cents: 2000,
  currency: string,
  payment_status: PAYMENT_STATUS,
  created_at: string
}