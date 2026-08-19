import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { loadRemoteModule } from './remote-loader';

@Component({
  selector: 'app-catalog',
  standalone: true,
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
  loading = signal(true);
  error = signal('');
  private readonly platformId = inject(PLATFORM_ID);

  constructor(title: Title, meta: Meta) {
    title.setTitle('Fleet catalog | AeroDesk');
    meta.updateTag({ name: 'description', content: 'Explore the federated  Airlines fleet catalog inside AeroDesk.' });
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.loading.set(false);
      return;
    }
    this.loadRemote();
  }

  private async loadRemote(): Promise<void> {
    try {
      const remote = await loadRemoteModule<{ mount: (rootElementId: string) => Promise<void> }>('fleet_catalog', 'http://localhost:4200/remoteEntry.js', './RemoteEntry');
      await remote.mount('remote-catalog-host');
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : String(error));
    } finally {
      this.loading.set(false);
    }
  }
}
