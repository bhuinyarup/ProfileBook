import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CreatePostComponent } from './create-post';
import { PostService } from '../../services/post';

describe('CreatePostComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatePostComponent],
      providers: [
        {
          provide: PostService,
          useValue: {
            createPost: () => of({ message: 'Submitted' })
          }
        }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(CreatePostComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
