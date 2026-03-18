import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { RazorpayAdapter, PaymentProcessor, PaymentResult } from '../payment-interfaces';

@Component({
  selector: 'app-razorpay-adapter',
  templateUrl: './razorpay-adapter.component.html',
  imports: [AllMaterialModule, FormsModule],
})
export class RazorpayAdapterComponent {
  amount = 75.0;
  currency = 'INR';
  description = 'Course Enrollment Fee';

  adapter: PaymentProcessor = new RazorpayAdapter();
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
