import { Component } from '@angular/core';
import { CarService } from '../car.service';

@Component({
  selector: 'app-comp-a2',
  templateUrl: './comp-a2.component.html',
  styleUrls: ['./comp-a2.component.css'],
})
export class CompA2Component {

  constructor(private carService: CarService) { }

  mecsList: any;
  carsListInfo: any;

  getMecsList() {
    this.mecsList = this.carService.getMecsList();
  }

  evtSendMoney() {
    let yourPaymentAmount = "1000Rs";
    this.carService.getPaymentDetails(yourPaymentAmount);
  }

  getInfoOfBangolore() {
    this.carsListInfo = this.carService.getAllInfo("Bangolore");
  }

}
