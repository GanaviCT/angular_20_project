import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Observable, Subject, Subscription, take, takeUntil } from 'rxjs';

@Component({
  selector: 'app-unsubscribe',
  imports: [AsyncPipe],
  templateUrl: './unsubscribe.html',
  styleUrl: './unsubscribe.css'
})
export class Unsubscribe implements OnInit {

  userList: any[]=[];
  http = inject(HttpClient);

  //way 1: when the single subscribe is there
  subscription!: Subscription

  //way 2 for multitple subscribe we can use array
  subscriptionList: Subscription[]=[];

  //way 3: takeUntil
  subTakeUntil!: Subject<void>;

  //way 4: take

  //way 5: using async pipe

  userList$ = new Observable<any[]>

  ngOnInit(): void {
    this.userList$ = this.http.get<any[]>("https://jsonplaceholder.typicode.com/users")
        this.getUsers();
        // this.getPost();
  }


//way 1 ex:
  // getUsers() {
  //   this.subscription = this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((res: any) =>{
  //     this.userList = res;
  //   })
  // }


//way 2 ex: getUsers or getPost
  //   getUsers() {
  //   this.subscriptionList.push(this.subscription = this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((res: any) =>{
  //     this.userList = res;
  //   }))
  // }

  // getPost() {
  //    const sub = this.http.get("https://jsonplaceholder.typicode.com/posts").subscribe((res:any)=>{
  //   })
  //   this.subscriptionList.push(sub)
  // }


//takeUntil

  //     getUsers() {
  //       this.http.get("https://jsonplaceholder.typicode.com/users").pipe(
  //         takeUntil(this.subTakeUntil)
  //       ).subscribe((res: any)=>{

  //       })
  // }

  //take operator
        getUsers() {
        this.http.get("https://jsonplaceholder.typicode.com/users").pipe(
          take(1)
        ).subscribe((res: any)=>{

        })
  }

  //use to clear the subscription done
  ngOnDestroy():void{
    this.subscription.unsubscribe();

      // for array of subscription
  this.subscriptionList.forEach(sub=>{
    sub.unsubscribe();
  })

  //for takeUntil
   this.subTakeUntil.next()
  }


}
