import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { APIResponseModal, IRole } from '../../modal/interface/role';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-roles',
  imports: [FormsModule, CommonModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css'
})
export class Roles implements OnInit{

  roleList: IRole[] = [];
  //dependency injection
  http = inject(HttpClient);

  ngOnInit(): void {
    this.getAllRoles();
  }

getAllRoles() {
  this.http.get<APIResponseModal>("/api/api/ClientStrive/GetAllRoles").subscribe((res: APIResponseModal) => {
    this.roleList = res.data;
  });
}



















  // firstName: string = 'John';
  // angularVersion = "20.0.0";
  // version: number = 20;
  // isActive: boolean = false;
  // currentDate: Date = new Date();
  // inputType: string = "checkbox";
  // selectState: string = "";

  // showAlert() {
  //   alert("welcome to angular");
  // }

  // showAlertWithName(message: string) {
  //   alert(message);
  // }
}
