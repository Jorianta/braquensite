import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { COLOR_THEMES } from './services/colortheme.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy
    },
    provideRouter(routes, withComponentInputBinding()),

    {
      provide: COLOR_THEMES,
      useValue: {
        'bicycle': {
          highlight:'#f0f0f0',
          primary: '#8f9bf6',
          secondary: '#ab4646',
          dark: '#161616'
        },
        'primates-at-work': {
          highlight:'#e9e5e4',
          primary: '#b19c49',
          secondary: '#763323',
          dark: '#30070f'
        },
        'big-top': {
          highlight:'#f6f6f6',
          primary: '#edcb63',
          secondary: '#ab4646',
          dark: '#2c0606'
        }
      }
    }
  ]
};
