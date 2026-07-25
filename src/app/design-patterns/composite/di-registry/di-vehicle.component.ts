import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Section } from '../section';
import { SECTION } from '../section.token';

@Component({
  selector: 'app-di-vehicle',
  imports: [AllMaterialModule, ReactiveFormsModule],
  providers: [{ provide: SECTION, useExisting: DiVehicleComponent }],
  template: `
    <mat-card class="section-card">
      <mat-card-header>
        <mat-card-title>Vehicle</mat-card-title>
        <mat-card-subtitle>provides SECTION</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content [formGroup]="form">
        <mat-form-field appearance="outline">
          <mat-label>Model</mat-label>
          <input matInput formControlName="model" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Number</mat-label>
          <input matInput formControlName="number" />
        </mat-form-field>
      </mat-card-content>
    </mat-card>
  `,
})
export class DiVehicleComponent implements Section {
  readonly sectionName = 'vehicle';

  readonly form = new FormGroup({
    model: new FormControl('', { nonNullable: true }),
    number: new FormControl('', { nonNullable: true }),
  });

  getValue(): unknown {
    return this.form.getRawValue();
  }
}
