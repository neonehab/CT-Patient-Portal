import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../material.module';
import { MedicationAndAllergiesRoutingModule } from './medication-and-allergies-routing.module';
import { MedicationFormComponent } from './components/medication-form/medication-form.component';
import { MedicationHistoryComponent } from './components/medication-history/medication-history.component';
import { MedicationDetailsComponent } from './components/medication-details/medication-details.component';
import { HttpClientModule } from '@angular/common/http';
import { MatLegacyCardModule as MatCardModule } from '@angular/material/legacy-card';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacySelectModule as MatSelectModule } from '@angular/material/legacy-select';
import { RouterModule } from '@angular/router';
import { EditMedicationComponent } from './components/medication-history/modal/edit-medication/edit-medication.component';

@NgModule({
  declarations: [
    MedicationFormComponent,
    MedicationHistoryComponent,
    MedicationDetailsComponent,
    EditMedicationComponent,
  ],
  imports: [
    CommonModule,
    MedicationAndAllergiesRoutingModule,
    FormsModule,
    HttpClientModule,
    MatCardModule,
    MatFormFieldModule,
    MaterialModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    RouterModule,
    ReactiveFormsModule,
  ],
})
export class MedicationAndAllergiesModule {}
