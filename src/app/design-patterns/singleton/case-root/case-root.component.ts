import { Component } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { ChildAComponent } from '../child-a/child-a.component';
import { ChildBComponent } from '../child-b/child-b.component';

@Component({
  selector: 'app-case-root',
  imports: [AllMaterialModule, ChildAComponent, ChildBComponent],
  templateUrl: './case-root.component.html',
})
export class CaseRootComponent {}
