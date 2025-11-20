import type { ActiveStatus } from "../common/enums";
import type { AppointmentI, AppointmentResponseI } from "./appointment";

export interface LaboratoryI {
  id?: number;
  appointment_id: number;
  test_name: string;
  result?: string | null;
  date?: string; // YYYY-MM-DD
  status: ActiveStatus;

  appointment?: AppointmentI;
}

export interface LaboratoryResponseI {
  id: number;
  appointment_id: number;
  test_name: string;
  result?: string | null;
  date: string;

  appointment?: AppointmentResponseI;
}
