import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { loggingInterceptor } from './shared/interceptors/logging.interceptor';
import { authInterceptor } from './auth/interceptors/auth.interceptor';
import { IMAGE_CONFIG, IMAGE_LOADER , ImageLoaderConfig } from '@angular/common';
import { config } from 'rxjs';
import { handleErrorInterceptor } from './utils/handleError.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes,withHashLocation()),
    provideHttpClient(withFetch(),withInterceptors([loggingInterceptor,authInterceptor,handleErrorInterceptor])),
    {
      provide : IMAGE_CONFIG,
      useValue : {placeholderResolution:40}
    },{
      provide: IMAGE_LOADER,
      useValue :(config:ImageLoaderConfig) => {
        return `${config.src}`
      }
    }
  ]
};
