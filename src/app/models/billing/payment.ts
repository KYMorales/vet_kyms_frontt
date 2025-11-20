import type { ActiveStatus } from "../common/enums";
import type { OwnerI, OwnerResponseI } from "../core/owner";

export interface PaymentI {
  id?: number;
  owner_id: number;
  amount: number;
  date?: string; // ISO datetime
  description?: string | null;
  status: ActiveStatus;

  owner?: OwnerI;
}

export interface PaymentResponseI {
  id: number;
  owner_id: number;
  amount: number;
  date?: string;
  description?: string | null;

  owner?: OwnerResponseI;
}
