import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module'; // Correct path to module

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch((err: any) => console.error(err)); // Explicit 'any' type to fix TS7006