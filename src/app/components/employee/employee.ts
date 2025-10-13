import { Component } from '@angular/core';
import { from, interval, Observable, of } from 'rxjs';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  cityList: string[] = ['Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad'];

  //convertig a simple variable to observable
  cityList$ = of(['Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad']);
  
  stateList$ = from(['Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad']);

  myInterval = interval(2000);

  constructor() {

    this.myInterval.subscribe((time: number) =>{
      console.log("timer:" + time);
    })

    this.cityList$.subscribe((listData: string[]) => {
      // debugger;
      console.log(listData);
    });

    this.stateList$.subscribe((list: string) => {
      // debugger;
      console.log(list);
    });

    const myObj$ =  new Observable(value => {
      value.next("Demo Observable");
    });

      //after the observable is created, we need to read the data wht observale is emmitting, 
  // So need to use subscribe method
  myObj$.subscribe(data => {

    console.log(data);
  });


  }

}
