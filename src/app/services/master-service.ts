import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APIResponseModal } from '../modal/interface/role';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  constructor(private http: HttpClient) { 

  }

  getDesignation(): Observable<APIResponseModal>{
    return this.http.get<APIResponseModal>("/api/api/ClientStrive/GetAllDesignation");
  }
  
}
