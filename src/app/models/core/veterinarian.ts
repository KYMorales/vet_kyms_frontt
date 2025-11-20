import type { ActiveStatus } from "../common/enums";
import type { AppointmentI, AppointmentResponseI } from "../clinical/appointment";

export interface VeterinarianI {
  id?: number;
  first_name: string;
  last_name: string;
  license_id: string;
  phone?: string | null;
  email?: string | null;
  status: ActiveStatus;

  appointments?: AppointmentI[];
}

export interface VeterinarianResponseI {
  id: number;
  first_name: string;
  last_name: string;
  license_id: string;
  phone?: string | null;
  email?: string | null;

  appointments?: AppointmentResponseI[];
}
