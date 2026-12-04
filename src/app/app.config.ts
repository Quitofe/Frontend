import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
<<<<<<< HEAD
import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { peticionInterceptor } from './admin/interceptors/peticion.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), 
              provideHttpClient(withFetch(), withInterceptorsFromDi()),
              { provide: HTTP_INTERCEPTORS, useClass: peticionInterceptor, multi: true },
              provideClientHydration(), 
              importProvidersFrom(BrowserModule), 
              importProvidersFrom(BrowserAnimationsModule),]

=======
import { provideHttpClient, withFetch } from '@angular/common/http';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideClientHydration(), importProvidersFrom(BrowserModule), importProvidersFrom(BrowserAnimationsModule) ,provideHttpClient(withFetch())]
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
};
