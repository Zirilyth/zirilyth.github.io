import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogTile } from './blog-tile';

describe('BlogTile', () => {
  let component: BlogTile;
  let fixture: ComponentFixture<BlogTile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogTile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogTile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
