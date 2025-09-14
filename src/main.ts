import 'zone.js';
import {bootstrapApplication} from '@angular/platform-browser';
import { App } from './app.component';
import { provideRouter, Routes } from '@angular/router';
import { routes } from './route';


bootstrapApplication(App, {
  providers: [provideRouter(routes)]
});
