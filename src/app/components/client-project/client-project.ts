import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientService } from '../../services/client-service';
import { APIResponseModal, Employee } from '../../modal/interface/role';
import { ClientClass } from '../../modal/class/ClientClass';

@Component({
  selector: 'app-client-project',
  imports: [ReactiveFormsModule],
  templateUrl: './client-project.html',
  styleUrls: ['./client-project.css']
})

export class ClientProject implements OnInit {

  projectForm: FormGroup = new FormGroup({
    clientProjectId: new FormControl(0),
    projectName: new FormControl("", [Validators.required, Validators.minLength(3)]),
    startDate: new FormControl(""),
    expectedEndDate: new FormControl(""),
    leadByEmpId: new FormControl(""),
    completedDate: new FormControl(""),
    contactPerson: new FormControl(""),
     contactPersonContactNo: new FormControl(""),
     totalEmpWorking: new FormControl(""),
    projectDescription: new FormControl(""),
     projectCost: new FormControl(""),
     projectDetails: new FormControl(""),
    contactPersonEmailId: new FormControl(""),
    clientId: new FormControl(""),
  });
    
    

  clientSrv = inject(ClientService);
  clientList: ClientClass[] = [];
  employeeList: Employee[] = [];


  firstName = signal("Angular_18");

  ngOnInit(): void {
    this.getAllClients();
    this.getAllEmployee();
  }

  changeFName() {
    this.firstName.set("reactive form");
  }

  getAllClients() {
    this.clientSrv.getAllClients().subscribe((res: APIResponseModal) => {
      this.clientList = res.data;
    });
  }

  getAllEmployee() {
    this.clientSrv.getAllEmployee().subscribe((res: APIResponseModal) => {
      this.employeeList = res.data as Employee[];
    });
  }

  onSaveProject() {
    const formValue = this.projectForm.value;
    this.clientSrv.addClientProjectUpdate(formValue).subscribe((res: APIResponseModal) => {
      if(res.result) {
        alert('Project saved successfully');
      } else {
        alert('Failed to save project');
      }
    });
  }
}
