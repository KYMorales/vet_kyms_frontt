import type { ActiveStatus } from "../common/enums";
import type { PrescriptionI, PrescriptionResponseI } from "./prescription";
import type { MedicationI, MedicationResponseI } from "./medication";

export interface PrescriptionMedicationI {
  id?: number;
  prescription_id: number;
  medication_id: number;
  status: ActiveStatus;

  prescription?: PrescriptionI;
  medication?: MedicationI;
}

export interface PrescriptionMedicationResponseI {
  id: number;
  prescription_id: number;
  medication_id: number;

  prescription?: PrescriptionResponseI;
  medication?: MedicationResponseI;
}
