import { Component } from '@angular/core';
import { CarService } from '../car.service';

@Component({
  selector: 'app-comp-b2',
  templateUrl: './comp-b2.component.html',
  styleUrls: ['./comp-b2.component.css'],
})
export class CompB2Component {
  Timings: any;
  paymentB: any;
  getCarsList: any;

  constructor(private carservice: CarService) {
    this.Timings = this.carservice.getAvailableSlots();

    // ✅ Subscribe to EventEmitter
    this.carservice.moneyEventEmitter.subscribe((result: string) => {
      console.log("Comp B2 received: " + result);
      this.paymentB = result;
    });
  }

  evtGetHydList() {
    this.getCarsList = this.carservice.getAllInfo("Hyderabad");
  }
}
