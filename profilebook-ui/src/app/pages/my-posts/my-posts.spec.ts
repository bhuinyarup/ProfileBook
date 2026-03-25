import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { MyPostsComponent } from './my-posts';
import { PostService } from '../../services/post';

describe('MyPostsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyPostsComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: {
                posts: []
              }
            }
          }
        },
        {
          provide: PostService,
          useValue: {}
        }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(MyPostsComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
