import type { ActiveStatus } from "../common/enums";
import type { OwnerI, OwnerResponseI } from "./owner";
import type { MedicalRecordI, MedicalRecordResponseI } from "./medical-record";
import type { AppointmentI, AppointmentResponseI } from "../clinical/appointment";
import type { PrescriptionI, PrescriptionResponseI } from "../treatments/prescription";

export interface PetI {
  id?: number;
  owner_id: number;
  name: string;
  species: string;
  breed?: string | null;
  sex?: string | null;
  birth_date?: string | null; // YYYY-MM-DD
  status: ActiveStatus;

  owner?: OwnerI;
  medical_record?: MedicalRecordI | null;
  appointments?: AppointmentI[];
  prescriptions?: PrescriptionI[];
}

export interface PetResponseI {
  id: number;
  owner_id: number;
  name: string;
  species: string;
  breed?: string | null;
  sex?: string | null;
  birth_date?: string | null;

  owner?: OwnerResponseI;
  medical_record?: MedicalRecordResponseI | null;
  appointments?: AppointmentResponseI[];
  prescriptions?: PrescriptionResponseI[];
}
