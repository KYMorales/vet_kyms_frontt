import type { ActiveStatus } from "../common/enums";
import type { PetI, PetResponseI } from "../core/pet";
import type { AppointmentI, AppointmentResponseI } from "../clinical/appointment";
import type { MedicationI, MedicationResponseI } from "./medication";
import type { PrescriptionMedicationI, PrescriptionMedicationResponseI } from "./prescription-medication";

export interface PrescriptionI {
  id?: number;
  pet_id: number;
  appointment_id: number;
  date?: string; // ISO datetime
  notes?: string | null;
  status: ActiveStatus;

  pet?: PetI;
  appointment?: AppointmentI;
  medications?: MedicationI[];
  prescription_medications?: PrescriptionMedicationI[];
}

export interface PrescriptionResponseI {
  id: number;
  pet_id: number;
  appointment_id: number;
  date?: string;
  notes?: string | null;

  pet?: PetResponseI;
  appointment?: AppointmentResponseI;
  medications?: MedicationResponseI[];
  prescription_medications?: PrescriptionMedicationResponseI[];
}
