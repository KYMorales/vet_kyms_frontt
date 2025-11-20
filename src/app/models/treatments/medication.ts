import type { ActiveStatus } from "../common/enums";
import type { PrescriptionI, PrescriptionResponseI } from "./prescription";
import type { PrescriptionMedicationI, PrescriptionMedicationResponseI } from "./prescription-medication";

export interface MedicationI {
  id?: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;

  prescriptions?: PrescriptionI[];
  prescription_medications?: PrescriptionMedicationI[];
}

export interface MedicationResponseI {
  id: number;
  name: string;
  description?: string | null;

  prescriptions?: PrescriptionResponseI[];
  prescription_medications?: PrescriptionMedicationResponseI[];
}
