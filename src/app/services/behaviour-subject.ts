import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, shareReplay, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BehaviourSubject {

  //Behavior Subject
  
  $courseDuration = new BehaviorSubject<string>("6 Months");

  $roleBehavior = new BehaviorSubject<string>("");
  $roleSubject = new Subject<string>();


  //Catched value
  private userDetails = new Map<number, Observable<any>>();

  constructor(private http: HttpClient) {}

  // getUserById(id: number) {
  //   return this.http.get("https://jsonplaceholder.typicode.com/users/" + id);
  // }

  //share replayable observable
    getUserById(id: number): any | undefined {
      if(!this.userDetails.has(id)) {
        const userDataObs =  this.http.get("https://jsonplaceholder.typicode.com/users/" + id).pipe(
          shareReplay(1)
        )
        this.userDetails.set(id, userDataObs);
      }
      return this.userDetails.get(id);
  }

  getUser() {
    return {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com'
    }
    }
}
