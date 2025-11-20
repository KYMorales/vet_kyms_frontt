import type { ActiveStatus } from "../common/enums";
import type { PetI, PetResponseI } from "./pet";
import type { PaymentI, PaymentResponseI } from "../billing/payment";

export interface OwnerI {
  id?: number;
  first_name: string;
  last_name: string;
  phone: string;
  email?: string | null;
  address?: string | null;
  status: ActiveStatus;

  // relaciones inversas
  pets?: PetI[];
  payments?: PaymentI[];
}

export interface OwnerResponseI {
  id: number;
  first_name: string;
  last_name: string;
  phone: string;
  email?: string | null;
  address?: string | null;

  // relaciones inversas
  pets?: PetResponseI[];
  payments?: PaymentResponseI[];
}
