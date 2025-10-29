import { Component, inject, OnInit } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { BehaviourSubject } from '../../services/behaviour-subject';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-subject-operators',
  imports: [FormsModule],
  templateUrl: './subject-operators.html',
  styleUrl: './subject-operators.css'
})
export class SubjectOperators implements OnInit {

  //Catching th data:
userId: number = 1;

  studentName$ = new Subject();

  rollNo$ = new Subject<number>();

  takeTill = new Subject<void>();

  courseName: Subject<string> = new Subject<string>();
  //for subject we cannot provide initial value like behavious subject
  //if we want to provide initial value then we can use behavious subject
  // courseName: BehaviorSubject<string> = new BehaviorSubject<string>("Angular");

//
userService = inject(BehaviourSubject)


  constructor() {
    setTimeout(() => {
      this.studentName$.next("Ganavi");
      this.rollNo$.next(200);
      this.takeTill.next();
      this.userService.$courseDuration.next("4 Months +1 ");
    }, 2000);
    
  }

  ngOnInit(): void {
    this.userService.$courseDuration.subscribe((res)=> {
      console.log("Course Duration:" + res);
    })
      this.studentName$.subscribe((res)=> {
        console.log("Student Name:" + res);
      })

      this.rollNo$.subscribe((res)=> {
        console.log("Roll No:" + res);
      })
  }


  getUserData() {
    this.userService.getUserById(this.userId).subscribe((res:any)=>{
      console.log("User Data:", res);
    })
  }
}
