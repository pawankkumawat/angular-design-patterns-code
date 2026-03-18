import { Component } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { ChildAComponent } from '../child-a/child-a.component';
import { ChildBComponent } from '../child-b/child-b.component';

@Component({
  selector: 'app-case-route',
  imports: [AllMaterialModule, ChildAComponent, ChildBComponent],
  templateUrl: './case-route.component.html',
})
export class CaseRouteComponent {}
