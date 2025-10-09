import { Component, inject, OnInit} from '@angular/core';
import { ClientClass } from '../../modal/class/ClientClass';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client-service';
import { APIResponseModal } from '../../modal/interface/role';

@Component({
  selector: 'app-client',
  imports: [FormsModule],
  templateUrl: './client.html',
  styleUrl: './client.css'
})
export class Client implements OnInit {

  //create instance of ClientClass
  clientObj: ClientClass = new ClientClass();
  clientList: ClientClass[] = [];

  clientService = inject(ClientService);

  ngOnInit(): void {
      this.loadClient();
  }

  loadClient() {
    this.clientService.getAllClients().subscribe((res:APIResponseModal) => {
      this.clientList = res.data;
    })
  }

  onSaveClient() {
    this.clientService.addUpdateClient(this.clientObj).subscribe((res:APIResponseModal) => {
      if(res.result) {
        alert('Client saved successfully');
        this.loadClient();
        this.clientObj = new ClientClass();
      } else {
        alert(res.message);
      }
    })
  }


  onUpdateClient(clientData: ClientClass) {
    this.clientObj = clientData;
  }

  onDeleteClient(clientId: number) {

    const confirmDelete = confirm("Are you sure you want to delete this client?");
    if (confirmDelete) {
      this.clientService.deleteClientById(clientId).subscribe((res:APIResponseModal) => {
      if(res.result) {
        alert('Client deleted successfully');
        this.loadClient();
        this.clientObj = new ClientClass();
      } else {
        alert(res.message);
      }
    })
  }
  }
}
