import { JsonPipe } from '@angular/common';
import { Component, inject, signal, viewChildren } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { SECTION } from '../section.token';
import { CreateOrderCoordinator } from './create-order-coordinator';
import { DiCustomerComponent } from './di-customer.component';
import { DiOrderComponent } from './di-order.component';
import { DiVehicleComponent } from './di-vehicle.component';

@Component({
  selector: 'app-create-order',
  imports: [AllMaterialModule, JsonPipe, DiCustomerComponent, DiVehicleComponent, DiOrderComponent],
  providers: [CreateOrderCoordinator],
  templateUrl: './create-order.component.html',
  styleUrl: '../composite.component.scss',
})
export class CreateOrderComponent {
  /** Automatically finds every child that provides SECTION — no manual register(). */
  private readonly sections = viewChildren(SECTION);
  private readonly coordinator = inject(CreateOrderCoordinator);

  readonly payload = signal<Record<string, unknown> | null>(null);

  save(): void {
    const request = this.coordinator.save(this.sections());
    this.payload.set(request);
    // Demo stand-in for: this.http.post('/api/order', request).subscribe();
    console.log('[Composite] create-order payload', request);
  }
}
