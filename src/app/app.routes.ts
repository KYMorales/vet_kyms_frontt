import { Routes } from '@angular/router';
/* ============================
   CORE
============================ */

// Owner
import { ShowOwners } from './components/core/owner/show-owners/show-owners';
import { CreateOwners } from './components/core/owner/create-owners/create-owners';
import { UpdateOwners } from './components/core/owner/update-owners/update-owners';

// Veterinarian
import { ShowVeterinarians } from './components/core/veterinarian/show-veterinarians/show-veterinarians';
import { CreateVeterinarians } from './components/core/veterinarian/create-veterinarians/create-veterinarians';
import { UpdateVeterinarians } from './components/core/veterinarian/update-veterinarians/update-veterinarians';

// Pet
import { ShowPets } from './components/core/pet/show-pets/show-pets';
import { CreatePets } from './components/core/pet/create-pets/create-pets';
import { UpdatePets } from './components/core/pet/update-pets/update-pets';

// Medical Record
import { ShowMedicalRecords } from './components/core/medical-record/show-medical-records/show-medical-records';
import { CreateMedicalRecords } from './components/core/medical-record/create-medical-records/create-medical-records';
import { UpdateMedicalRecords } from './components/core/medical-record/update-medical-records/update-medical-records';


/* ============================
   CLINICAL
============================ */

// Appointment
import { ShowAppointments } from './components/clinical/appointment/show-appointments/show-appointments';
import { CreateAppointments } from './components/clinical/appointment/create-appointments/create-appointments';
import { UpdateAppointments } from './components/clinical/appointment/update-appointments/update-appointments';

// Procedure
import { ShowProcedures } from './components/clinical/procedure/show-procedures/show-procedures';
import { CreateProcedures } from './components/clinical/procedure/create-procedures/create-procedures';
import { UpdateProcedures } from './components/clinical/procedure/update-procedures/update-procedures';

// Laboratory
import { ShowLaboratories } from './components/clinical/laboratory/show-laboratories/show-laboratories';
import { CreateLaboratories } from './components/clinical/laboratory/create-laboratories/create-laboratories';
import { UpdateLaboratories } from './components/clinical/laboratory/update-laboratories/update-laboratories';


/* ============================
   TREATMENTS
============================ */

// Vaccine
import { ShowVaccines } from './components/treatments/vaccine/show-vaccines/show-vaccines';
import { CreateVaccines } from './components/treatments/vaccine/create-vaccines/create-vaccines';
import { UpdateVaccines } from './components/treatments/vaccine/update-vaccines/update-vaccines';

// Vaccine Application
import { ShowVaccineApplications } from './components/treatments/vaccine-application/show-vaccine-applications/show-vaccine-applications';
import { CreateVaccineApplications } from './components/treatments/vaccine-application/create-vaccine-applications/create-vaccine-applications';
import { UpdateVaccineApplications } from './components/treatments/vaccine-application/update-vaccine-applications/update-vaccine-applications';

// Medication
import { ShowMedications } from './components/treatments/medication/show-medications/show-medications';
import { CreateMedications } from './components/treatments/medication/create-medications/create-medications';
import { UpdateMedications } from './components/treatments/medication/update-medications/update-medications';

// Prescription
import { ShowPrescriptions } from './components/treatments/prescription/show-prescriptions/show-prescriptions';
import { CreatePrescriptions } from './components/treatments/prescription/create-prescriptions/create-prescriptions';
import { UpdatePrescriptions } from './components/treatments/prescription/update-prescriptions/update-prescriptions';

// Prescription Medication
import { ShowPrescriptionMedications } from './components/treatments/prescription-medication/show-prescription-medications/show-prescription-medications';
import { CreatePrescriptionMedications } from './components/treatments/prescription-medication/create-prescription-medications/create-prescription-medications';
import { UpdatePrescriptionMedications } from './components/treatments/prescription-medication/update-prescription-medications/update-prescription-medications';


/* ============================
   BILLING
============================ */

// Payment
import { ShowPayments } from './components/billing/payment/show-payments/show-payments';
import { CreatePayments } from './components/billing/payment/create-payments/create-payments';
import { UpdatePayments } from './components/billing/payment/update-payments/update-payments';


/* ============================
   ROUTES
============================ */

export const routes: Routes = [
    { 
        path: '', 
        redirectTo: '/', 
        pathMatch: 'full' 
    },

    // CORE
    { path: "owners", component: ShowOwners },
    { path: "owners/create", component: CreateOwners },
    { path: "owners/update/:id", component: UpdateOwners },

    { path: "veterinarians", component: ShowVeterinarians },
    { path: "veterinarians/create", component: CreateVeterinarians },
    { path: "veterinarians/update/:id", component: UpdateVeterinarians },

    { path: "pets", component: ShowPets },
    { path: "pets/create", component: CreatePets },
    { path: "pets/update/:id", component: UpdatePets },

    { path: "medical-records", component: ShowMedicalRecords },
    { path: "medical-records/create", component: CreateMedicalRecords },
    { path: "medical-records/update/:id", component: UpdateMedicalRecords },


    // CLINICAL
    { path: "appointments", component: ShowAppointments },
    { path: "appointments/create", component: CreateAppointments },
    { path: "appointments/update/:id", component: UpdateAppointments },

    { path: "procedures", component: ShowProcedures },
    { path: "procedures/create", component: CreateProcedures },
    { path: "procedures/update/:id", component: UpdateProcedures },

    { path: "laboratories", component: ShowLaboratories },
    { path: "laboratories/create", component: CreateLaboratories },
    { path: "laboratories/update/:id", component: UpdateLaboratories },


    // TREATMENTS
    { path: "vaccines", component: ShowVaccines },
    { path: "vaccines/create", component: CreateVaccines },
    { path: "vaccines/update/:id", component: UpdateVaccines },

    { path: "vaccine-applications", component: ShowVaccineApplications },
    { path: "vaccine-applications/create", component: CreateVaccineApplications },
    { path: "vaccine-applications/update/:id", component: UpdateVaccineApplications },

    { path: "medications", component: ShowMedications },
    { path: "medications/create", component: CreateMedications },
    { path: "medications/update/:id", component: UpdateMedications },

    { path: "prescriptions", component: ShowPrescriptions },
    { path: "prescriptions/create", component: CreatePrescriptions },
    { path: "prescriptions/update/:id", component: UpdatePrescriptions },

    { path: "prescription-medications", component: ShowPrescriptionMedications },
    { path: "prescription-medications/create", component: CreatePrescriptionMedications },
    { path: "prescription-medications/update/:id", component: UpdatePrescriptionMedications },


    // BILLING
    { path: "payments", component: ShowPayments },
    { path: "payments/create", component: CreatePayments },
    { path: "payments/update/:id", component: UpdatePayments },

];

