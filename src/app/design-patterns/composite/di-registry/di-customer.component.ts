import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Section } from '../section';
import { SECTION } from '../section.token';

@Component({
  selector: 'app-di-customer',
  imports: [AllMaterialModule, ReactiveFormsModule],
  providers: [{ provide: SECTION, useExisting: DiCustomerComponent }],
  template: `
    <mat-card class="section-card">
      <mat-card-header>
        <mat-card-title>Customer</mat-card-title>
        <mat-card-subtitle>provides SECTION</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content [formGroup]="form">
        <mat-form-field appearance="outline">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" />
        </mat-form-field>
      </mat-card-content>
    </mat-card>
  `,
})
export class DiCustomerComponent implements Section {
  readonly sectionName = 'customer';

  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true }),
  });

  getValue(): unknown {
    return this.form.getRawValue();
  }
}
