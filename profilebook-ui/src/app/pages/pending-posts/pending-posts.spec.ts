import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { PendingPostsComponent } from './pending-posts';
import { PostService } from '../../services/post';

describe('PendingPostsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingPostsComponent],
      providers: [
        {
          provide: PostService,
          useValue: {
            getPendingPosts: () => of([]),
            updateStatus: () => of({ message: 'Updated' })
          }
        }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(PendingPostsComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
