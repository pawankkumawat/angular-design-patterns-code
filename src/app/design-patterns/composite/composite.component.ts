import { Component, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { CreateOrderComponent } from './di-registry/create-order.component';
import { CreateOrderViewchildComponent } from './viewchild/create-order-viewchild.component';

@Component({
  selector: 'app-composite',
  imports: [AllMaterialModule, CreateOrderViewchildComponent, CreateOrderComponent],
  templateUrl: './composite.component.html',
  styleUrl: './composite.component.scss',
})
export class CompositeComponent {
  headerText = input<string>('');
}
