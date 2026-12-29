import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import {
  PreloadAllModules, provideRouter, withHashLocation, withInMemoryScrolling, withPreloading,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      // Addresses look like /#/about. GitHub Pages has no server-side routing, so
      // without the # refreshing or sharing an inner page would give a 404.
      withHashLocation(),
      // New pages open at the top; Back returns to the previous scroll position.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      // Fetch the other pages in the background once the homepage is ready.
      withPreloading(PreloadAllModules),
    ),
  ],
};
