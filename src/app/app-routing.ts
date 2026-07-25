import { Routes } from '@angular/router';
import { CustomerFooterComponent } from './component-design/customer-footer/customer-footer.component';
import { VehicleFooterComponent } from './component-design/vehicle-footer/vehicle-footer.component';
import { LoginComponent } from './login/login.component';
import { BridgeComponent } from './design-patterns/bridge/bridge.component';
import { BridgeExtensionComponent } from './design-patterns/bridge-extension/bridge-extension.component';
import { SingletonComponent } from './design-patterns/singleton/singleton.component';
import { CounterService } from './design-patterns/singleton/counter.service';
import { AdapterComponent } from './design-patterns/adapter/adapter.component';
import { SimpleFactoryComponent } from './design-patterns/simple-factory/simple-factory.component';
import { SimpleFactoryServiceComponent } from './design-patterns/simple-factory-service/simple-factory-service.component';
import { StrategyComponent } from './design-patterns/strategy/strategy.component';
import { CompositeComponent } from './design-patterns/composite/composite.component';

export const routeslist: Routes = [

  {
    path: '',
    component: LoginComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'bridge',
    component: BridgeComponent,
    data: { headerText: 'Bridge Pattern' },
  },
  {
    path: 'bridge-extension',
    component: BridgeExtensionComponent,
    data: { headerText: 'Bridge Extension' },
  },
  {
    path: 'custfoot',
    component: CustomerFooterComponent,
  },
  {
    path: 'vehclefoot',
    component: VehicleFooterComponent,
  },
  {
    path: 'singleton',
    component: SingletonComponent,
    data: { headerText: 'Singleton Pattern' },
    providers: [CounterService],
  },
  {
    path: 'adapter',
    component: AdapterComponent,
    data: { headerText: 'Adapter Pattern' },
  },
  {
    path: 'simple-factory',
    component: SimpleFactoryComponent,
    data: { headerText: 'Simple Factory Pattern' },
  },
  {
    path: 'simple-factory-service',
    component: SimpleFactoryServiceComponent,
    data: { headerText: 'Simple Factory + DI (InjectionToken)' },
  },
  {
    path: 'strategy',
    component: StrategyComponent,
    data: { headerText: 'Strategy Pattern' },
  },
  {
    path: 'composite',
    component: CompositeComponent,
    data: { headerText: 'Composite Pattern' },
  },
];
