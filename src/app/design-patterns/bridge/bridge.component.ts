import { Component, input, OnInit } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { Content2Component } from './content2/content2.component';
import { Content1Component } from './content1/content1.component';

@Component({
    templateUrl: './bridge.component.html',
    styles: [],
    imports: [AllMaterialModule,Content2Component,Content1Component]
})
export class BridgeComponent implements OnInit {
  /** Set automatically from route data (data: { headerText: '...' }) when withComponentInputBinding() is enabled */
  headerText = input<string>('');

  ngOnInit() {
  }
}
