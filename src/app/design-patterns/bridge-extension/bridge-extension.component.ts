import { Component, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { CustomerSampleComponent } from './customer-sample/customer-sample.component';
import { VehicleSampleComponent } from './vehicle-sample/vehicle-sample.component';

@Component({
  selector: 'app-bridge-extension',
  imports: [AllMaterialModule, CustomerSampleComponent, VehicleSampleComponent],
  templateUrl: './bridge-extension.component.html',
  styleUrl: './bridge-extension.component.scss',
})
export class BridgeExtensionComponent {
  headerText = input<string>('');
}
