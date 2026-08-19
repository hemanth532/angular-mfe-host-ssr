import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(title: Title, meta: Meta) {
    title.setTitle('AeroDesk | Airlines operations hub');
    meta.updateTag({ name: 'description', content: 'AeroDesk is an SSR-ready Airlines operations hub for flight, gate, and customer experience teams.' });
    meta.updateTag({ name: 'robots', content: 'index, follow' });
    meta.updateTag({ property: 'og:title', content: 'AeroDesk | Airlines operations hub' });
    meta.updateTag({ property: 'og:description', content: 'A focused microfrontend host for real-time airline operations.' });
    meta.updateTag({ property: 'og:type', content: 'website' });
  }
}
