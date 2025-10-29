//uncomment the code to see the observable in action

// import { Component } from '@angular/core';
// import { from, interval, Observable, of } from 'rxjs';

// @Component({
//   selector: 'app-employee',
//   imports: [],
//   templateUrl: './employee.html',
//   styleUrl: './employee.css'
// })
// export class Employee {

//   cityList: string[] = ['Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad'];

//   //convertig a simple variable to observable
//   cityList$ = of(['Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad']);
  
//   stateList$ = from(['Pune', 'Mumbai', 'Chennai', 'Bangalore', 'Hyderabad']);

//   myInterval = interval(2000);

//   constructor() {

//     this.myInterval.subscribe((time: number) =>{
//       console.log("timer:" + time);
//     })

//     this.cityList$.subscribe((listData: string[]) => {
//       // debugger;
//       console.log(listData);
//     });

//     this.stateList$.subscribe((list: string) => {
//       // debugger;
//       console.log(list);
//     });

//     const myObj$ =  new Observable(value => {
//       value.next("Demo Observable");
//     });

//       //after the observable is created, we need to read the data wht observale is emmitting, 
//   // So need to use subscribe method
//   myObj$.subscribe(data => {

//     console.log(data);
//   });


//   }

// }






import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { filter, from, map, of } from 'rxjs';
import { MasterService } from '../../services/master-service';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  noList = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  roleNumber = of([11, 22, 33, 44, 55, 66, 77, 88, 99, 100]);

  masterService = inject(MasterService);

  constructor() {
    //whole data
        this.masterService.getJsonUser().subscribe((res:any) => {
      console.log(res);
    });

    //single data
     this.masterService.getSingleUser().subscribe((res:any) => {
      console.log(res);
    });


//from operator filter

    // this.noList.pipe(
    //   filter(num => num % 6 === 0)
    // ).subscribe((res: number) => {
    //   console.log(res);
    // });

    //of operator filter used 
    //array filter

    // this.roleNumber.pipe(
    //   map((result) => result.filter(m => m % 22 ===0))
    // ).subscribe((res) => {
    //   console.log(res);
    // });


  }

}
