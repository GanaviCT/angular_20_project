import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { APIResponseModal } from '../modal/interface/role';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  constructor(private http: HttpClient) { }

  // saveClient(clientData: any) {
  //   return this.http.post('/api/clients', clientData);
  // }

  getAllClients ():Observable<APIResponseModal> {
    return this.http.get<APIResponseModal>(environment.API_URL + 'GetAllClients');
    // return this.http.get('/api/clients');
  }

  addUpdateClient (clientData: any):Observable<APIResponseModal> {
    return this.http.post<APIResponseModal>(environment.API_URL + 'AddUpdateClient', clientData);
  }

  deleteClientById (clientId: number):Observable<APIResponseModal> {
    return this.http.delete<APIResponseModal>(environment.API_URL + 'DeleteClientByClientId?clientId=' + clientId);
  }

}
