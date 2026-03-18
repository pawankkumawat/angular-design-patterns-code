import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { PayPalAdapter, PaymentProcessor, PaymentResult } from '../payment-interfaces';

@Component({
  selector: 'app-paypal-adapter',
  templateUrl: './paypal-adapter.component.html',
  imports: [AllMaterialModule, FormsModule],
})
export class PaypalAdapterComponent {
  amount = 49.99;
  currency = 'USD';
  description = 'Premium Subscription';

  adapter: PaymentProcessor = new PayPalAdapter();
  result = signal<PaymentResult | null>(null);
  refundResult = signal<PaymentResult | null>(null);

  processPayment() {
    this.result.set(this.adapter.processPayment(this.amount, this.currency, this.description));
    this.refundResult.set(null);
  }

  refundPayment() {
    const currentResult = this.result();
    if (currentResult?.transactionId) {
      this.refundResult.set(this.adapter.refundPayment(currentResult.transactionId, this.amount));
    }
  }
}
