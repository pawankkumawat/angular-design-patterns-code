import { Component } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { FOOTER_SAMPLE_TOKEN, IFooterSample, INext, NEXT_TOKEN } from '../footer-sample.token';
import { FooterSampleComponent } from '../footer-sample/footer-sample.component';

@Component({
  selector: 'app-customer-sample',
  imports: [AllMaterialModule, FooterSampleComponent],
  templateUrl: './customer-sample.component.html',
  styleUrl: './customer-sample.component.scss',
  providers: [
    {
      provide: FOOTER_SAMPLE_TOKEN,
      useExisting: CustomerSampleComponent,
    },
    {
      provide: NEXT_TOKEN,
      useExisting: CustomerSampleComponent,
    },
  ],
})
export class CustomerSampleComponent implements IFooterSample, INext {
  save(): void {
    console.log('CustomerSample save');
  }

  discard(): void {
    console.log('CustomerSample discard');
  }

  refresh(): void {
    console.log('CustomerSample refresh');
  }
  next(): void {
    console.log('CustomerSample next');
  }
}
