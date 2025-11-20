import type { ActiveStatus } from "../common/enums";
import type { AppointmentI, AppointmentResponseI } from "./appointment";

export interface ProcedureI {
  id?: number;
  appointment_id: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;

  appointment?: AppointmentI;
}

export interface ProcedureResponseI {
  id: number;
  appointment_id: number;
  name: string;
  description?: string | null;

  appointment?: AppointmentResponseI;
}
