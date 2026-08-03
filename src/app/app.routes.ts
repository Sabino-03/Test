import { Routes } from '@angular/router';
import { SignInComponent } from './components/signin-component/signin.component';
import { LogInComponent } from './components/login-component/login.component';

export const routes: Routes = [

    {   path: "",
        component: SignInComponent
    },

    {
        path: "enter",
        component: LogInComponent
    }

];
