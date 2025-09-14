import { Routes } from '@angular/router';
import { About } from './components/about/about.component';
import { Help } from './components/help/help.component';
import { Contact } from './components/contact/contact.component';
import { guards } from './guard';

export const routes: Routes = [
  { path: '', component: About },
  { path: 'help', component: Help, canActivate: [guards] },
  { path: 'contact', component: Contact, canActivate: [guards] },
];
