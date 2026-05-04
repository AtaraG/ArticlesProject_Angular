import { Routes } from '@angular/router';
import { Users } from './Pages/users/users';
import { UserProfile } from './Pages/user-profile/user-profile';
import { Articles } from './Pages/articles/articles';

export const routes: Routes = [
{path:'',redirectTo:'users',pathMatch:"full"},
{path:'users', component:Users },
{path:'user/:Userid' ,component:UserProfile},
{path:'user/:Userid/articles' ,component:Articles}
];
