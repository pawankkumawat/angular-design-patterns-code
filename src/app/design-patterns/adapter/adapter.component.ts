import { Component, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { PaypalAdapterComponent } from './paypal-adapter/paypal-adapter.component';
import { StripeAdapterComponent } from './stripe-adapter/stripe-adapter.component';
import { RazorpayAdapterComponent } from './razorpay-adapter/razorpay-adapter.component';

@Component({
  templateUrl: './adapter.component.html',
  styles: [],
  imports: [AllMaterialModule, PaypalAdapterComponent, StripeAdapterComponent, RazorpayAdapterComponent],
})
export class AdapterComponent {
  headerText = input<string>('');
}
