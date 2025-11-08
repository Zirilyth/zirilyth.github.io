import { Component, input } from '@angular/core';
import { Card } from 'primeng/card';
import { RouterLink } from '@angular/router';
import { ContentFile } from '@analogjs/content';
import PostAttributes from '../../../post-attributes';
import { PrimeTemplate } from 'primeng/api';

@Component({
  selector: 'app-blog-tile',
	imports: [
		Card,
		RouterLink,
		PrimeTemplate
	],
  templateUrl: './blog-tile.html',
  styleUrl: './blog-tile.css',
})
export class BlogTile {
	blog = input.required<ContentFile<PostAttributes>>();
}
