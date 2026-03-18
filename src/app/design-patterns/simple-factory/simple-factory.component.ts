import { Component, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { PaymentProcessorFactory, PaymentMethod } from './payment-factory';
import { PaymentProcessor, PaymentResult } from '../adapter/payment-interfaces';

@Component({
  templateUrl: './simple-factory.component.html',
  styleUrl: './simple-factory.component.scss',
  imports: [AllMaterialModule, FormsModule],
})
export class SimpleFactoryComponent {
  headerText = input<string>('');

  selectedMethod = signal<PaymentMethod>('paypal');
  processor = signal<PaymentProcessor>(PaymentProcessorFactory.create('paypal'));
  factoryLog = signal<string[]>([]);

  amount = 49.99;
  currency = 'USD';
  description = 'Premium Subscription';

  result = signal<PaymentResult | null>(null);
  refundResult = signal<PaymentResult | null>(null);

  activeProcessorName = computed(() => {
    switch (this.selectedMethod()) {
      case 'paypal': return 'PayPalAdapter';
      case 'stripe': return 'StripeAdapter';
      case 'razorpay': return 'RazorpayAdapter';
    }
  });

  onMethodChange(method: PaymentMethod) {
    this.selectedMethod.set(method);
    this.result.set(null);
    this.refundResult.set(null);

    const logs: string[] = [];
    logs.push(`[Client] User selected: "${method}"`);
    logs.push(`[Client] Calling: PaymentProcessorFactory.create("${method}")`);
    logs.push(`[Factory] switch("${method}") → new ${this.activeProcessorName()}()`);

    const newProcessor = PaymentProcessorFactory.create(method);
    logs.push(`[Factory] Returned: ${this.activeProcessorName()} instance`);
    logs.push(`[Client] Ready to process payments via ${this.activeProcessorName()}`);

    this.processor.set(newProcessor);
    this.factoryLog.set(logs);
  }

  processPayment() {
    this.result.set(
      this.processor().processPayment(this.amount, this.currency, this.description)
    );
    this.refundResult.set(null);
  }

  refundPayment() {
    const currentResult = this.result();
    if (currentResult?.transactionId) {
      this.refundResult.set(
        this.processor().refundPayment(currentResult.transactionId, this.amount)
      );
    }
  }
}
