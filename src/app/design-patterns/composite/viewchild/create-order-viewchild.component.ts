import { JsonPipe } from '@angular/common';
import { Component, signal, viewChild } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Section } from '../section';
import { VcCustomerComponent } from './vc-customer.component';
import { VcOrderComponent } from './vc-order.component';
import { VcVehicleComponent } from './vc-vehicle.component';

@Component({
  selector: 'app-create-order-viewchild',
  imports: [AllMaterialModule, JsonPipe, VcCustomerComponent, VcVehicleComponent, VcOrderComponent],
  templateUrl: './create-order-viewchild.component.html',
  styleUrl: '../composite.component.scss',
})
export class CreateOrderViewchildComponent {
  /** Signal-based ViewChild queries — typed as Section for a uniform save contract. */
  private readonly customer = viewChild.required(VcCustomerComponent);
  private readonly vehicle = viewChild.required(VcVehicleComponent);
  private readonly order = viewChild.required(VcOrderComponent);

  readonly payload = signal<Record<string, unknown> | null>(null);

  save(): void {
    const sections: Section[] = [
      this.customer(),
      this.vehicle(),
      this.order(),
    ];

    const request = sections.reduce<Record<string, unknown>>((acc, section) => {
      acc[section.sectionName] = section.getValue();
      return acc;
    }, {});

    this.payload.set(request);
    // Demo stand-in for: this.http.post('/api/order', request).subscribe();
    console.log('[ViewChild] create-order payload', request);
  }
}
