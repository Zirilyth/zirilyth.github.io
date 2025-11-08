import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injectContentFiles } from '@analogjs/content';

import PostAttributes from '../../post-attributes';
import { BlogTile } from '../../components/blog/blog-tile/blog-tile';

@Component({
  selector: 'app-blog',
	imports: [RouterLink, BlogTile],
  template: `

	  <h1>Blog Archive</h1>
	  <div class="flex flex-wrap gap-3">
	  @for (post of posts; track post.attributes.slug) {
		  <app-blog-tile [blog]="post"></app-blog-tile>

	  }
	  </div>
  `,
  styles: `
	  `,
})
export default class Blog {
  readonly posts = injectContentFiles<PostAttributes>();
}
