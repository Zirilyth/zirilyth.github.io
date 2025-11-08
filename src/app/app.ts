import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/core/header/header';
import { Footer } from './components/core/footer/footer';

@Component({
  selector: 'app-root',
	imports: [RouterOutlet, Header, Footer],
  template: `
    <div class="layout-wrapper mx-5">
      <blog-header class="mb-5 mt-5 sticky"></blog-header>
      <div class="layout-main-container">
        <div class="layout-main min-h-lvh">
          <router-outlet></router-outlet>
        </div>
        <blog-footer class=" mt-5 px-1 bottom-0"></blog-footer>
      </div>
      <div class=" layout-mask animate-fadein"></div>
    </div>
  `,
  styles: `
  `,
})
export class App {}
