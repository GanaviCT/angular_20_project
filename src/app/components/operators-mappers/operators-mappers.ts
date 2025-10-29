import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { concatMap, exhaustMap, forkJoin, mergeMap, of, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-operators-mappers',
  imports: [ReactiveFormsModule],
  templateUrl: './operators-mappers.html',
  styleUrl: './operators-mappers.css'
})
export class OperatorsMappers {


//observables
  stateData$ = of(["KA", "UP", "BH", "GJ", "RJ"]);
  cityData$ = of(["Bangalore", "Lucknow", "Bhopal", "Gandhinagar", "Jaipur"]);

  http = inject(HttpClient)

  searchControl: FormControl = new FormControl()

  loginClick$ = new Subject<void>();


  constructor() {

    //switchMap

    // this.searchControl.valueChanges.subscribe((search:string)=>{
    //   this.http.get("https://dummyjson.com/products/search?q=" + search).subscribe((res:any)=>{
    //     console.log("response"+ res)
    //   })
    // })

    this.searchControl.valueChanges.pipe(
      concatMap((search:string)=> this.http.get("https://dummyjson.com/products/search?q=" + search))
    ).subscribe((res:any)=>{
      console.log(res)
    })



    //forkJoin
// variables using apis
    const $users = this.http.get("https://jsonplaceholder.typicode.com/users");
    const $post = this.http.get("https://jsonplaceholder.typicode.com/posts");

    forkJoin([$users, $post]).subscribe((res: any)=>{

    })
    
    //observables using static data
    forkJoin([this.stateData$, this.cityData$]).subscribe((data) => {
      console.log("States and Cities:", data);
    });
    this.stateData$.subscribe((states) => {
      console.log("States:", states);
    });

    this.cityData$.subscribe((cities) => {
      console.log("Cities:", cities);
    });


    //exhaustMap

    this.loginClick$.pipe(
      exhaustMap(()=>{
        return this.http.get("https://jsonplaceholder.typicode.com/users")
      })
    ).subscribe((res:any)=>{

    })
  }

  onLogin(){
    this.loginClick$.next();
  }


}







//forkJoin operator beloooowwww is one example

// import { HttpClient } from '@angular/common/http';
// import { Component, inject } from '@angular/core';
// import { forkJoin, of } from 'rxjs';

// @Component({
//   selector: 'app-operators-mappers',
//   imports: [],
//   templateUrl: './operators-mappers.html',
//   styleUrl: './operators-mappers.css'
// })
// export class OperatorsMappers {


// //observables
//   stateData$ = of(["KA", "UP", "BH", "GJ", "RJ"]);
//   cityData$ = of(["Bangalore", "Lucknow", "Bhopal", "Gandhinagar", "Jaipur"]);

//   http = inject(HttpClient)

//   constructor() {
// // variables using apis
//     const $users = this.http.get("https://jsonplaceholder.typicode.com/users");
//     const $post = this.http.get("https://jsonplaceholder.typicode.com/posts");

//     forkJoin([$users, $post]).subscribe((res: any)=>{

//     })
    
//     //observables using static data
//     forkJoin([this.stateData$, this.cityData$]).subscribe((data) => {
//       console.log("States and Cities:", data);
//     });
//     this.stateData$.subscribe((states) => {
//       console.log("States:", states);
//     });

//     this.cityData$.subscribe((cities) => {
//       console.log("Cities:", cities);
//     });
//   }

// }
