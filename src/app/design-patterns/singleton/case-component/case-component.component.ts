import { Component } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { ChildOwnInstanceComponent } from './child-own-instance.component';

@Component({
  selector: 'app-case-component',
  imports: [AllMaterialModule, ChildOwnInstanceComponent],
  templateUrl: './case-component.component.html',
})
export class CaseComponentComponent {}
