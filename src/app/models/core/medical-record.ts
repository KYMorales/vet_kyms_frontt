import type { ActiveStatus } from "../common/enums";
import type { PetI, PetResponseI } from "./pet";

export interface MedicalRecordI {
  id?: number;
  pet_id: number;
  created_at?: string; // ISO datetime
  notes?: string | null;
  status: ActiveStatus;

  pet?: PetI;
}

export interface MedicalRecordResponseI {
  id: number;
  pet_id: number;
  created_at?: string;
  notes?: string | null;

  pet?: PetResponseI;
}
