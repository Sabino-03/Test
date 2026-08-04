import { Routes } from '@angular/router';
import { SignInComponent } from './components/signin-component/signin.component';
import { LogInComponent } from './components/login-component/login.component';
import { DashBoardComponent } from './components/dashboard-component/dashboard.component';
import { AuthGuard } from './services/guards/auth.guard';

export const routes: Routes = [

    {   path: "",
        component: SignInComponent
    },

    {
        path: "enter",
        component: LogInComponent
    },

    {
        path: "home",
        component: DashBoardComponent,
        canActivate: [AuthGuard]
    }

];
