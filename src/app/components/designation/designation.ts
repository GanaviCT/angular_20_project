import { Component, inject, OnInit } from '@angular/core';
import { MasterService } from '../../services/master-service';
import { APIResponseModal, IDesignation } from '../../modal/interface/role';

@Component({
  selector: 'app-designation',
  imports: [],
  templateUrl: './designation.html',
  styleUrl: './designation.css'
})
export class Designation implements OnInit{

  designationList: IDesignation[] = [];

  masterService = inject(MasterService);

  ngOnInit(): void {
      this.masterService.getDesignation().subscribe((result: APIResponseModal) => {
          this.designationList = result.data;
      }, error => {
          console.error('Error fetching designations:', error);
          alert('Failed to load designations. Please try again later.');
      });
  }

}
