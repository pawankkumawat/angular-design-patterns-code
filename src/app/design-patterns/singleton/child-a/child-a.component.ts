import { Component, inject, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { CounterService } from '../counter.service';

@Component({
  selector: 'app-child-a',
  imports: [AllMaterialModule],
  templateUrl: './child-a.component.html',
})
export class ChildAComponent {
  label = input('Child A');
  counterService = inject(CounterService);
}
