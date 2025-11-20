import type { ActiveStatus } from "../common/enums";
import type { AppointmentI, AppointmentResponseI } from "../clinical/appointment";
import type { VaccineI, VaccineResponseI } from "./vaccine";

export interface VaccineApplicationI {
  id?: number;
  appointment_id: number;
  vaccine_id: number;
  date_applied?: string; // YYYY-MM-DD
  status: ActiveStatus;

  appointment?: AppointmentI;
  vaccine?: VaccineI;
}

export interface VaccineApplicationResponseI {
  id: number;
  appointment_id: number;
  vaccine_id: number;
  date_applied: string;

  appointment?: AppointmentResponseI;
  vaccine?: VaccineResponseI;
}
