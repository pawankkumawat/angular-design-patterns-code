import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Section } from '../section';
import { SECTION } from '../section.token';

@Component({
  selector: 'app-di-order',
  imports: [AllMaterialModule, ReactiveFormsModule],
  providers: [{ provide: SECTION, useExisting: DiOrderComponent }],
  template: `
    <mat-card class="section-card">
      <mat-card-header>
        <mat-card-title>Order</mat-card-title>
        <mat-card-subtitle>provides SECTION</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content [formGroup]="form">
        <mat-form-field appearance="outline">
          <mat-label>Amount</mat-label>
          <input matInput type="number" formControlName="amount" />
        </mat-form-field>
      </mat-card-content>
    </mat-card>
  `,
})
export class DiOrderComponent implements Section {
  readonly sectionName = 'order';

  readonly form = new FormGroup({
    amount: new FormControl(1000, { nonNullable: true }),
  });

  getValue(): unknown {
    return this.form.getRawValue();
  }
}
