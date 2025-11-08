import { Component } from '@angular/core';
import { SharedModule } from 'primeng/api';
import { Card } from 'primeng/card';

@Component({
  selector: 'blog-footer',
  imports: [
    SharedModule,
    Card
  ],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

}
