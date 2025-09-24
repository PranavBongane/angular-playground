import { Routes } from '@angular/router';
import { DataBinding } from '../pages/data-binding/data-binding';
import { ControlFlow } from '../pages/control-flow/control-flow';
import { DynamicCss } from '../pages/dynamic-css/dynamic-css';
import { Users } from '../pages/users/users';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dataBinding',
        pathMatch: 'full'
    },
    {
        path: "dataBinding",
        component: DataBinding
    },
    {
        path: "controlflow",
        component: ControlFlow
    },
    {
        path: "dynamicCss",
        component: DynamicCss
    },
    {
        path: "users",
        component: Users
    }
];
