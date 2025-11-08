import { Component } from '@angular/core';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { Ripple } from 'primeng/ripple';

@Component({
	selector: 'blog-header',
	imports: [
		Menubar,
		Ripple
	],
	templateUrl: './header.html',
	styleUrl: './header.css',
})
export class Header {
	items: MenuItem[] = [
		{
			label: 'Home',
			icon: 'pi pi-home',
			routerLink: '/'
		},
		{
			label: 'Projects',
			icon: 'pi pi-user',
			routerLink: '/projects'
		},
		{
			label: 'Blog',
			icon: 'pi pi-book',
			routerLink: '/blog'
		},
		{
			label: 'Foundry',
			icon: 'pi pi-book',
			routerLink: '/foundry'
		}
	];
}
