import { provideHttpClient } from "@angular/common/http";
import { ApplicationConfig, provideZonelessChangeDetection } from "@angular/core";
import { routeslist } from "./app-routing";
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { AllMaterialModule } from "./angular-material/all-material-module";


export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routeslist, withComponentInputBinding()),
    provideHttpClient(),
    AllMaterialModule
    // Custom providers or third-party library providers go here
  ]
};
