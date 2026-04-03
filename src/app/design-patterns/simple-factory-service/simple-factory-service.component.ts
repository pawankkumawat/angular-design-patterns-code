import { Component, inject, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { PaymentProcessor, PaymentResult } from '../adapter/payment-interfaces';
import { PaymentProcessorFactoryService } from './payment-processor-factory.service';
import { provideRealPaymentProcessors } from './payment-processor.providers';
import { PaymentMethod } from './payment-processor.tokens';

@Component({
  templateUrl: './simple-factory-service.component.html',
  styleUrl: './simple-factory-service.component.scss',
  imports: [AllMaterialModule, FormsModule],
  providers: provideRealPaymentProcessors(),
})
export class SimpleFactoryServiceComponent {
  private readonly paymentFactory = inject(PaymentProcessorFactoryService);

  headerText = input<string>('');

  selectedMethod = signal<PaymentMethod>('paypal');
  processor = signal<PaymentProcessor>(this.paymentFactory.create('paypal'));
  factoryLog = signal<string[]>([]);

  amount = 49.99;
  currency = 'USD';
  description = 'Premium Subscription';

  result = signal<PaymentResult | null>(null);
  refundResult = signal<PaymentResult | null>(null);

  activeProcessorName = computed(() => {
    switch (this.selectedMethod()) {
      case 'paypal':
        return 'PayPalAdapter';
      case 'stripe':
        return 'StripeAdapter';
      case 'razorpay':
        return 'RazorpayAdapter';
    }
  });

  onMethodChange(method: PaymentMethod) {
    this.selectedMethod.set(method);
    this.result.set(null);
    this.refundResult.set(null);

    const logs: string[] = [];
    logs.push(`[Client] User selected: "${method}"`);
    logs.push(
      `[Client] Calling: PaymentProcessorFactoryService.create("${method}") via DI`,
    );
    logs.push(
      `[DI] injector.get(${this.activeProcessorName()} token) → ${this.activeProcessorName()} instance`,
    );

    const newProcessor = this.paymentFactory.create(method);
    logs.push(`[Factory] Returned: ${this.activeProcessorName()} instance`);
    logs.push(`[Client] Ready to process payments via ${this.activeProcessorName()}`);

    this.processor.set(newProcessor);
    this.factoryLog.set(logs);
  }

  processPayment() {
    this.result.set(
      this.processor().processPayment(this.amount, this.currency, this.description),
    );
    this.refundResult.set(null);
  }

  refundPayment() {
    const currentResult = this.result();
    if (currentResult?.transactionId) {
      this.refundResult.set(
        this.processor().refundPayment(currentResult.transactionId, this.amount),
      );
    }
  }
}
