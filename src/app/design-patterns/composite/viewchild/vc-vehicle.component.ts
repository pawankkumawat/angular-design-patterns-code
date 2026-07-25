import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Section } from '../section';

@Component({
  selector: 'app-vc-vehicle',
  imports: [AllMaterialModule, ReactiveFormsModule],
  template: `
    <mat-card class="section-card">
      <mat-card-header>
        <mat-card-title>Vehicle</mat-card-title>
        <mat-card-subtitle>viewChild section</mat-card-subtitle>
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
export class VcVehicleComponent implements Section {
  readonly sectionName = 'vehicle';

  readonly form = new FormGroup({
    model: new FormControl('', { nonNullable: true }),
    number: new FormControl('', { nonNullable: true }),
  });

  getValue(): unknown {
    return this.form.getRawValue();
  }
}
