import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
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

  //operator example : rxjs
  getJsonUser() {
    return this.http.get("https://jsonplaceholder.typicode.com/users").pipe(
      tap(userList => {
        console.log('User List:', userList);
      }),
      map((userList: any) => userList.map((user:any)=>{
        return {id: user.id, name: user.name}
      }))
    )
  }

  getSingleUser() {
    return this.http.get("https://jsonplaceholder.typicode.com/users/2").pipe(
      map((userData:any)=> userData.address)
    );

  }
  
}
