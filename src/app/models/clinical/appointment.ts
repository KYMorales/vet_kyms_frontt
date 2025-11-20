import type { ActiveStatus } from "../common/enums";
import type { PetI, PetResponseI } from "../core/pet";
import type { VeterinarianI, VeterinarianResponseI } from "../core/veterinarian";
import type { ProcedureI, ProcedureResponseI } from "./procedure";
import type { LaboratoryI, LaboratoryResponseI } from "./laboratory";
import type { VaccineApplicationI, VaccineApplicationResponseI } from "../treatments/vaccine-application";
import type { PrescriptionI, PrescriptionResponseI } from "../treatments/prescription";

export interface AppointmentI {
  id?: number;
  pet_id: number;
  veterinarian_id?: number | null;
  date: string; // ISO datetime
  reason?: string | null;
  notes?: string | null;
  status: ActiveStatus;

  pet?: PetI;
  veterinarian?: VeterinarianI | null;
  procedures?: ProcedureI[];
  laboratory_tests?: LaboratoryI[];
  vaccine_applications?: VaccineApplicationI[];
  prescriptions?: PrescriptionI[];
}

export interface AppointmentResponseI {
  id: number;
  pet_id: number;
  veterinarian_id?: number | null;
  date: string;
  reason?: string | null;
  notes?: string | null;

  pet?: PetResponseI;
  veterinarian?: VeterinarianResponseI | null;
  procedures?: ProcedureResponseI[];
  laboratory_tests?: LaboratoryResponseI[];
  vaccine_applications?: VaccineApplicationResponseI[];
  prescriptions?: PrescriptionResponseI[];
}
