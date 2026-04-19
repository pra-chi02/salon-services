import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Services } from './components/services/services';
import { Booking } from './components/booking/booking';
import { Home } from './components/home/home';
import { AuthGuard } from './guards/auth-guard';
import { LoginComponent } from './components/login/login';
import { Summary } from './components/summary/summary';
import { Contact } from './components/contact/contact';
import { Signup } from './components/signup/signup';

export const routes: Routes = [

  // 🔥 HOME
  { path: '', component: Home },

  // 🔥 PUBLIC PAGES
  { path: 'services', component: Services },
  { path: 'contact', component: Contact },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: Signup },

  // 🔐 PROTECTED ROUTES
  {
    path: 'booking',
    component: Booking,
    canActivate: [AuthGuard]
  },
  {
    path: 'summary',
    component: Summary,
    canActivate: [AuthGuard] // 🔥 important
  },

  // 🚨 INVALID ROUTE REDIRECT
  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}