import { Routes } from '@angular/router';
import { CatalogComponent } from './catalog.component';

export const routes: Routes = [
	{ path: '', loadComponent: () => import('./overview.component').then((module) => module.OverviewComponent) },
	{ path: 'catalog', component: CatalogComponent },
	{ path: '**', redirectTo: '' }
];
