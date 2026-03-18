import { Component, inject, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { CounterService } from '../counter.service';

@Component({
  selector: 'app-child-b',
  imports: [AllMaterialModule],
  templateUrl: './child-b.component.html',
})
export class ChildBComponent {
  label = input('Child B');
  counterService = inject(CounterService);
}
