import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { FeedPost, PostService } from '../services/post';

export const homePostsResolver: ResolveFn<FeedPost[]> = () => {
  return inject(PostService).getApprovedPosts().pipe(
    catchError((error) => {
      console.error(error);
      return of([]);
    })
  );
};
