import { Component, inject, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { CounterService } from '../counter.service';

@Component({
  selector: 'app-child-own-instance',
  imports: [AllMaterialModule],
  providers: [CounterService],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>{{ label() }}</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <p><strong>Instance ID:</strong> {{ counterService.instanceId }}</p>
        <p><strong>Count:</strong> {{ counterService.count() }}</p>
      </mat-card-content>
      <mat-card-actions>
        <button mat-raised-button color="primary" (click)="counterService.increment()">Increment</button>
        <button mat-stroked-button (click)="counterService.reset()">Reset</button>
      </mat-card-actions>
    </mat-card>
  `,
})
export class ChildOwnInstanceComponent {
  label = input('Child');
  counterService = inject(CounterService);
}
