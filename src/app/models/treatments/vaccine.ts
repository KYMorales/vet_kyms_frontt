import type { ActiveStatus } from "../common/enums";
import type { VaccineApplicationI, VaccineApplicationResponseI } from "./vaccine-application";

export interface VaccineI {
  id?: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;

  applications?: VaccineApplicationI[];
}

export interface VaccineResponseI {
  id: number;
  name: string;
  description?: string | null;

  applications?: VaccineApplicationResponseI[];
}
