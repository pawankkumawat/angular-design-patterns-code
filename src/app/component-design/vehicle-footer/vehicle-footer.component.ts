import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable, BehaviorSubject, forkJoin, Subject, combineLatest } from 'rxjs';
import { map, take, tap, concatMap, share, exhaustMap, delay } from 'rxjs/operators';
import { Customer, Vehicle, OtherInfo, DataService, Order } from 'src/app/services/data.service';
import { RightsService } from 'src/app/services/rights.service';
import { VehicleComponent } from '../good-component-design/vehicle/vehicle.component';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { FOOTER_TOKEN, IFooter } from '../token';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-vehicle-footer',
  imports: [CommonModule, VehicleComponent, AllMaterialModule, FooterComponent],
  templateUrl: './vehicle-footer.component.html',
  styleUrl: './vehicle-footer.component.scss',
  standalone: true,
  providers: [{
    provide: FOOTER_TOKEN,
    useExisting: VehicleFooterComponent
  }]
})
export class VehicleFooterComponent implements IFooter {

  candeactivate(): boolean {
    return this.formArr.touched;
  };

  data$!: Observable<boolean>;

  // Signal to track if data is loaded (controls progress bar visibility)
  dataLoaded = signal(false);

  // Signal to track refresh completion
  refreshCount = signal(0);

  // Signals to store original data for discard functionality
  originalCustomer = signal<Customer>(new Customer());
  originalVehicle = signal<Vehicle>(new Vehicle());
  originalOther = signal<OtherInfo>(new OtherInfo());

  // Effect that runs when refreshCount changes
  refreshEffect = effect(() => {
    const count = this.refreshCount();
    if (count > 0) {
      console.log('Vehicle data refreshed');
    }
  });

  customer$ = new BehaviorSubject<Customer>(new Customer());
  vehicle$ = new BehaviorSubject<Vehicle>(new Vehicle());
  other$ = new BehaviorSubject<OtherInfo>(new OtherInfo());
  rightsSub = new BehaviorSubject<boolean>(false);
  constructor(private dataService: DataService,
    private activatedRoute: ActivatedRoute,
    private rightsService: RightsService,
    private fb: FormBuilder) {

  }
  ngOnInit(): void {
    this.declareStreams();
    this.subscribeToData();
    this.subscribeSave();
  }

  subscribeToData() {
    this.data$.subscribe();
  }


  declareStreams() {
    // Set dataLoaded to false to show progress bar during refresh
    this.dataLoaded.set(false);

    let id$ = this.activatedRoute.params.pipe(
      map((params) => +params['id']),
      take(1)
    );
    let rights$ = this.rightsService.getRights().pipe(
      map((rights) => rights.hasUpdateRights),
      tap((updateRight) => this.rightsSub.next(updateRight)));

    let orderData$ = id$.pipe(
      concatMap((orderId) => this.dataService.getOrderData(orderId)),
      share()
    )
    let customerData$ = orderData$.pipe(
      concatMap((order: Order) => this.dataService.getCustomerData(order.custId)),
    )
    let vehicleData$ = orderData$.pipe(
      concatMap((order: Order) => this.dataService.getVehicleData(order.VehicleId)),
    )
    let otherData$ = orderData$.pipe(
      concatMap((order: Order) => this.dataService.getOtherInfo(order.orderId)),
    )

    this.data$ = forkJoin([customerData$, vehicleData$, otherData$, rights$]).pipe(
      tap(([customer, vehicle, otherData, hasRights]) => {
        this.formArr.clear();
        this.formArr.reset();
        customer.hasRights = hasRights;
        vehicle.hasRights = hasRights;
        otherData.hasRights = hasRights;
        
        // Store original data in signals for discard functionality
        this.originalCustomer.set({...customer});
        this.originalVehicle.set({...vehicle});
        this.originalOther.set({...otherData});
        
        this.customer$.next(customer);
        this.vehicle$.next(vehicle);
        this.other$.next(otherData);
        
        // Set dataLoaded signal to true
        this.dataLoaded.set(true);
        // Update signal to trigger effect after data is loaded
        this.refreshCount.update(c => c + 1);
      }),
      map(() => true)
    )
  }

  refresh() {
    this.declareStreams();
  }

  discard() {
    // Reset to original values from signals - instant, no progress bar
    this.customer$.next({...this.originalCustomer()});
    this.vehicle$.next({...this.originalVehicle()});
    this.other$.next({...this.originalOther()});
    this.formArr.markAsPristine();
    this.formArr.markAsUntouched();
  }

  sub = new Subject<boolean>();

  save() {
    console.log('Saving Vehicle');
    this.sub.next();
  }

  subscribeSave() {
    let completeObj = {}
    this.formArr.controls.forEach((fg) => {
      let obj = fg.getRawValue();
      Object.assign(completeObj, obj)
    })
    this.sub.asObservable().pipe(
      exhaustMap((x) => this.dataService.saveData(completeObj)),
      tap(()=>console.log('Vehicle Data saved'))
    )
      .subscribe(() => {
        this.refresh();
      });
  }


  formArr = this.fb.array([]);

  onVehicleFormHandler(event: any) {
    this.formArr.push(event);
  }
  onCustomerFormHandler(event: any) {
    this.formArr.push(event);
  }
  onOtherFormHandler(event: any) {
    this.formArr.push(event);
  }

  isPristine$ = this.formArr.valueChanges.pipe(
    delay(0),
    map(() => this.formArr.pristine),
  )
  isInvalid$ = this.formArr.valueChanges.pipe(
    delay(0),
    map(() => this.formArr.invalid),
  )

  saveButtonStatus$ = combineLatest([this.isPristine$, this.isInvalid$, this.rightsSub]).pipe(
    map(([isPristine, isInvalid, rights]) => {
      return isPristine || isInvalid || !rights;
    })
  )

  formNotDirty$ = this.formArr.valueChanges.pipe(
    delay(0),
    map(() => !this.formArr.dirty),
  )
  discardBtnStatus$ = combineLatest([this.formNotDirty$, this.rightsSub]).pipe(
    map(([isPristine, rights]) => {
      console.log('discardBtnStatus$', isPristine)
      return isPristine || !rights;
    })
  )

}