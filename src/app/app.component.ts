import { MediaMatcher } from '@angular/cdk/layout';
import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { RouterdataService } from './services/routerdata.service';
import { RouterOutlet } from '@angular/router';
import { AllMaterialModule } from './angular-material/all-material-module';
import { TreeNestedChildAccessorOverviewExample } from './shared/tree.component';
import { AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: true,
    imports: [RouterOutlet,AllMaterialModule,AsyncPipe,TreeNestedChildAccessorOverviewExample]
})
export class AppComponent {
  protected readonly isMobile = signal(true);

  private readonly _mobileQuery: MediaQueryList;
  private readonly _mobileQueryListener: () => void;
  header = 'Dashboard';
  routeData$!:Observable<any>;

  constructor(
    public routerdataService:RouterdataService
  ) {
    // this.mobileQuery = media.matchMedia('(max-width: 600px)');
    // this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    // this.mobileQuery.addListener(this._mobileQueryListener);
    // this.routeData$ = this.routerdataService.routeData$;

     const media = inject(MediaMatcher);
     this.routeData$ = inject(RouterdataService).routeData$;

    this._mobileQuery = media.matchMedia('(max-width: 600px)');
    this.isMobile.set(this._mobileQuery.matches);
    this._mobileQueryListener = () => this.isMobile.set(this._mobileQuery.matches);
    this._mobileQuery.addEventListener('change', this._mobileQueryListener);
  }

  ngOnDestroy(): void {
     this._mobileQuery.removeEventListener('change', this._mobileQueryListener);
  }

   protected readonly shouldRun = /(^|.)(stackblitz|webcontainer).(io|com)$/.test(
    window.location.host,
  );
}
