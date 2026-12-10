import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { COLOR_THEMES } from './services/colortheme.service';
import { linkButtons, myButtons } from './util/link-buttons';
import { LINK_BUTTONS, MY_BUTTONS } from './pages/Home.component';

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
          dark: '#161616',
          source: 'https://lospec.com/palette-list/bicycle'
        },
        'primates-at-work': {
          highlight:'#e9e5e4',
          primary: '#b19c49',
          secondary: '#763323',
          dark: '#30070f',
          source: 'https://lospec.com/palette-list/primates-at-work'
        },
        'big-top': {
          highlight:'#f6f6f6',
          primary: '#edcb63',
          secondary: '#ab4646',
          dark: '#2c0606',
          source: 'https://lospec.com/palette-list/big-top'
        },
        'lost-woods': {
          highlight:'#8da343',
          primary: '#6b641b',
          secondary: '#652626',
          dark: '#250e38',
          source: 'https://lospec.com/palette-list/lost-woods'
        },
        'agent': {
          highlight:'#e3f6e3',
          primary: '#54a454',
          secondary: '#484e4b',
          dark: '#111416',
          source: 'https://lospec.com/palette-list/agent'
        },
        'americana': {
          highlight:'#fce4a8',
          primary: '#71969f',
          secondary: '#d71a21',
          dark: '#01334e',
          source: 'https://lospec.com/palette-list/americana'
        },
        'slurry-gb': {
          highlight:'#ffffc7',
          primary: '#d4984a',
          secondary: '#4e494c',
          dark: '#00303b',

          source: 'https://lospec.com/palette-list/slurry-gb'
        },
        // removing until I have a way to show credit
        // 'b4sement': {
        //   highlight:'#f0f6f0',
        //   primary: '#3dff98',
        //   secondary: '#ff4adc',
        //   dark: '#222323',

        //   source: 'https://lospec.com/palette-list/b4sement'
        // }
      }
    },
    {
      provide: LINK_BUTTONS,
      useValue: linkButtons
    },
    {
      provide: MY_BUTTONS,
      useValue: myButtons
    }
  ]
};
