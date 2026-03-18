import { Component, OnInit } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';

@Component({
  selector: 'app-content2',
  templateUrl: './content2.component.html',
  styles: [],
  imports: [AllMaterialModule]
})
export class Content2Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  reload() {
    console.log("Vehicle Reloaded");
  }


}
