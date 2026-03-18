import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { StripeAdapter, PaymentProcessor, PaymentResult } from '../payment-interfaces';

@Component({
  selector: 'app-stripe-adapter',
  templateUrl: './stripe-adapter.component.html',
  imports: [AllMaterialModule, FormsModule],
})
export class StripeAdapterComponent {
  amount = 99.99;
  currency = 'USD';
  description = 'E-Commerce Order #1042';

  adapter: PaymentProcessor = new StripeAdapter();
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
