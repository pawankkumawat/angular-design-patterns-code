import { Component, Injector, OnInit, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Strategy, StrategyMap } from './strategies';

@Component({
  selector: 'app-strategy',
  imports: [AllMaterialModule],
  templateUrl: './strategy.component.html',
  styleUrl: './strategy.component.scss',
})
export class StrategyComponent implements OnInit {
  headerText = input<string>('');

  isChecked = true;

  strategy!: Strategy;

  constructor(private injector: Injector) {}

  ngOnInit() {
    this.strategy = this.injector.get<Strategy>(StrategyMap.get(true));
  }

  uploadFile(target: EventTarget | null) {
    const t = target as HTMLInputElement;
    const filesArray = Array.prototype.slice.call(t?.files);
    this.strategy.processFiles(filesArray);
  }

  toggleHandler(isChecked: boolean) {
    this.isChecked = isChecked;
    this.strategy = this.injector.get<Strategy>(StrategyMap.get(isChecked));
  }
}


//  ---------------------------------------------------------------------------
//  Alternative (commented): no Strategy types — branch with if / else in one
//  place. Each new mode adds more branches here instead of a new class + map.
//  ---------------------------------------------------------------------------
//  import { Component, input } from '@angular/core';
//  import { AllMaterialModule } from 'src/app/angular-material/all-material-module';

//  @Component({
//    selector: 'app-strategy',
//    imports: [AllMaterialModule],
//    templateUrl: './strategy.component.html',
//    styleUrl: './strategy.component.scss',
//  })
//  export class StrategyComponent {
//    headerText = input<string>('');

//    isChecked = true;

//    uploadFile(target: EventTarget | null) {
//      const t = target as HTMLInputElement;
//      const filesArray = Array.prototype.slice.call(t?.files);
//      if (this.isChecked) {
//        console.log('Processing with Compression');
//      } else {
//        console.log('Processing without Compression');
//      }
//      // use filesArray in real processing...
//    }

//    toggleHandler(isChecked: boolean) {
//      this.isChecked = isChecked;
//    }
//  }
//  ---------------------------------------------------------------------------

