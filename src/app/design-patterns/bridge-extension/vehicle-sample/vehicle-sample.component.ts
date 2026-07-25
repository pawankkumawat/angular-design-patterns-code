import { Component } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { FOOTER_SAMPLE_TOKEN, IFooterSample, INext } from '../footer-sample.token';
import { FooterSampleComponent } from '../footer-sample/footer-sample.component';

@Component({
  selector: 'app-vehicle-sample',
  imports: [AllMaterialModule, FooterSampleComponent],
  templateUrl: './vehicle-sample.component.html',
  styleUrl: './vehicle-sample.component.scss',
  providers: [
    {
      provide: FOOTER_SAMPLE_TOKEN,
      useExisting: VehicleSampleComponent,
    },
  ],
})
export class VehicleSampleComponent implements IFooterSample {
  save(): void {
    console.log('VehicleSample save');
  }

  discard(): void {
    console.log('VehicleSample discard');
  }

  refresh(): void {
    console.log('VehicleSample refresh');
  }
 
}
