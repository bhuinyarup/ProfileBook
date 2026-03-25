import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { API_BASE_URL } from '../api.config';
import { PostService } from './post';

describe('PostService', () => {
  let service: PostService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(PostService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should load approved posts', () => {
    service.getApprovedPosts().subscribe();

    const request = httpMock.expectOne(`${API_BASE_URL}/Posts/approved`);
    expect(request.request.method).toBe('GET');
  });

  it('should update a user post', () => {
    service.updatePost(7, { content: 'Updated content for review', imageUrl: null }).subscribe();

    const request = httpMock.expectOne(`${API_BASE_URL}/Posts/7`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body.content).toContain('Updated content');
  });
});
