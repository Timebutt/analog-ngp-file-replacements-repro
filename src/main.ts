import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { environment } from './environments/environment';

@Component({
    selector: 'app-root',
    template: `<p>{{ apiUrl }} (production: {{ production }})</p>`,
})
class App {
    apiUrl = environment.apiUrl;
    production = environment.production;
}

bootstrapApplication(App).catch((error) => console.error(error));
