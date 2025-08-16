import { Injectable, EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  moneyEventEmitter = new EventEmitter<string>();  // 👈 define emitter

  getMecsList() {
    return ["John", "Peter"];
  }

  getAvailableSlots() {
    return ["10:00 AM", "2:00 PM", "5:00 PM"];
  }

  getAllInfo(city: string) {
    if (city === "Hyderabad") {
      return "Cars List in Hyderabad: 100000";
    } else if (city === "Bangolore") {
      return "Cars List in Bangolore: 200000";
    }
    return "No Info";
  }

  getPaymentDetails(amount: string) {
    this.moneyEventEmitter.emit(amount);   // 👈 trigger event
  }
}
