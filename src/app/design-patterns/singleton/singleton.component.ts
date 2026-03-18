import { Component, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { CaseRootComponent } from './case-root/case-root.component';
import { CaseComponentComponent } from './case-component/case-component.component';
import { CaseRouteComponent } from './case-route/case-route.component';
import { CaseClassicComponent } from './case-classic/case-classic.component';

@Component({
  selector: 'app-singleton',
  imports: [
    AllMaterialModule,
    CaseRootComponent,
    CaseComponentComponent,
    CaseRouteComponent,
    CaseClassicComponent,
  ],
  templateUrl: './singleton.component.html',
  styleUrl: './singleton.component.scss',
})
export class SingletonComponent {
  headerText = input<string>('');
}
