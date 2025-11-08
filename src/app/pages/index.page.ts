import { Component } from '@angular/core';
import { Divider } from 'primeng/divider';
import { Card } from 'primeng/card';
import { Chip } from 'primeng/chip';
import { NgOptimizedImage } from '@angular/common';
import { Carousel } from 'primeng/carousel';
import { PrimeTemplate } from 'primeng/api';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-home',
	imports: [
		Divider,
		Card,
		Chip,
		NgOptimizedImage,
		Carousel,
		PrimeTemplate,
		RouterLink
	],
	template: `
		<!--	About me section-->
		<span class="flex">
			<p-card class="flex-2">
				<h1 class="font-extrabold text-6xl">Heya, It's Faye! </h1>
				<div class="mt-2 flex gap-3">
					<p-chip>Web Developer</p-chip>
					<p-chip>Game Developer</p-chip>
					<p-chip>Archer</p-chip>
					<p-chip>Crafter</p-chip>
				</div>
				<p>
					A professional web developer and game dev hobbist working on TTRPG content and occasionally video games.
				</p>
				<p>

					Im also an avid crafter, and I love to make things from costumes to 3D prints, and more.
				</p>
			</p-card>
			<div class="flex"><img ngSrc="/assets/profilepic.png" height="460" width="460"/></div>
		</span>
		<p-divider></p-divider>
		<p-card>
			<h2 class="font-extrabold text-4xl">My Projects</h2>
			<div class="p-4">
				<p-carousel [circular]="true" [numVisible]="3" [value]="projects">
					<ng-template pTemplate="item" let-item>
						<p-card class="border-4 shadow-2xs m-3 bg-purple-950" [routerLink]="['/projects/', item.slug]"
								[header]="item.title">
							<ng-template pTemplate="header">
								<img [src]="item.coverImage" alt="Post Image">
							</ng-template>

							<p>{{ item.description }}</p>
						</p-card>

					</ng-template>
				</p-carousel>
			</div>
		</p-card>

		<p-divider></p-divider>
		<div>
			<h2 class="font-extrabold text-4xl">My Blog</h2>
		</div>

	`
})
export default class Home {
 projects = [{
	 slug: 'my-analog-blog',
	 title: 'My Analog Blog',
	 description: 'A blog about my projects and my thoughts on them',
	 coverImage: '/assets/blogcover.png'
 },{
	 slug: 'my-analdog-blog',
	 title: 'My Analog Blog',
	 description: 'A blog about my projects and my thoughts on them',
 },{
	 slug: 'my-analdog-blog',
	 title: 'My Analog Blog',
 },{
	 slug: 'my-analdog-blog',
	 title: 'My Analog Blog',
 }]
}
