import { Routes } from '@angular/router';
import { Master } from './components/master/master';
import { Employee } from './components/employee/employee';
import { Client } from './components/client/client';
import { ClientProject } from './components/client-project/client-project';
import { SubjectOperators } from './components/subject-operators/subject-operators';
import { OperatorsMappers } from './components/operators-mappers/operators-mappers';
import { RxjsReactiveForm } from './components/rxjs-reactive-form/rxjs-reactive-form';
import { Unsubscribe } from './components/unsubscribe/unsubscribe';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'master',
        pathMatch: 'full'
    },
    // {
    //     path: 'master', component: Master
    // },
    {
        path: 'employee', component: Employee
    },
    {
        path: 'subject', component: SubjectOperators
    },
    {
        path: 'operators', component: OperatorsMappers
    },
    {
        path: 'rxjsreactive', component: RxjsReactiveForm
    },
    {
        path: 'unsubscribe', component: Unsubscribe
    }
    // {
    //     path: 'client', component: Client
    // },
    // {
    //     path: 'clientProject', component: ClientProject
    // }
];
