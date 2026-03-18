import { Component, OnInit } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';

@Component({
    selector: 'app-content1',
    templateUrl: './content1.component.html',
    styleUrls: ['./content1.component.scss'],
    imports: [AllMaterialModule]
})
export class Content1Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  reload(){
    console.log("Customer Reloaded");
  }

}
