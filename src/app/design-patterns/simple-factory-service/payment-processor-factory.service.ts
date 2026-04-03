import { Injectable, Injector } from '@angular/core';
import type { PaymentProcessor } from '../adapter/payment-interfaces';
import {
  PaymentMethod,
  PAYMENT_PROCESSOR_BY_METHOD,
} from './payment-processor.tokens';

@Injectable()
export class PaymentProcessorFactoryService {
  constructor(private readonly injector: Injector) {}

  create(method: PaymentMethod): PaymentProcessor {
    const token = PAYMENT_PROCESSOR_BY_METHOD[method];
    if (token === undefined) {
      throw new Error(`Unknown payment method: ${method}`);
    }
    return this.injector.get(token);
  }
}
