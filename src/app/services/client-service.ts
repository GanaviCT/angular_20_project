import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { APIResponseModal } from '../modal/interface/role';
import { Constant } from '../constant/Constants';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  constructor(private http: HttpClient) { }

  // saveClient(clientData: any) {
  //   return this.http.post('/api/clients', clientData);
  // }

  getAllUser(){
    return this.http.get("https://jsonplaceholder.typicode.com/users");
  }

  getAllClients ():Observable<APIResponseModal> {
    return this.http.get<APIResponseModal>(environment.API_URL + Constant.API_METHOD.GET_ALL_API);
  }

  getAllEmployee ():Observable<APIResponseModal> {
    return this.http.get<APIResponseModal>(environment.API_URL + Constant.API_METHOD.GET_ALL_EMPLOYEE);
  }
  

  addUpdateClient (clientData: any):Observable<APIResponseModal> {
    return this.http.post<APIResponseModal>(environment.API_URL + 'AddUpdateClient', clientData);
  }

  deleteClientById (clientId: number):Observable<APIResponseModal> {
    return this.http.delete<APIResponseModal>(environment.API_URL + 'DeleteClientByClientId?clientId=' + clientId);
  }

  addClientProjectUpdate (obj: ClientService):Observable<APIResponseModal> {
    return this.http.post<APIResponseModal>(environment.API_URL + 'AddUpdateClientProject', obj);
  }

}
