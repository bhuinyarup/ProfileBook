import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { HomeComponent } from './home';
import { AuthService } from '../../services/auth';
import { PostService } from '../../services/post';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: {
                posts: [
                  {
                    postId: 1,
                    content: 'Project milestone achieved',
                    imageUrl: null,
                    createdAt: new Date().toISOString(),
                    username: 'rupayan',
                    fullName: 'Rupayan B',
                    likeCount: 2,
                    commentCount: 1,
                    isLikedByCurrentUser: false,
                    comments: []
                  }
                ]
              }
            }
          }
        },
        {
          provide: AuthService,
          useValue: {
            getToken: () => null
          }
        },
        {
          provide: PostService,
          useValue: {}
        }
      ]
    }).compileComponents();
  });

  it('should create and load resolver posts', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.posts.length).toBe(1);
  });
});
