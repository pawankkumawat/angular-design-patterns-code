import { Component } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { ClassicSingleton } from '../classic-singleton';

@Component({
  selector: 'app-case-classic',
  imports: [AllMaterialModule],
  templateUrl: './case-classic.component.html',
})
export class CaseClassicComponent {
  singletonA = ClassicSingleton.getInstance();
  singletonB = ClassicSingleton.getInstance();
}
