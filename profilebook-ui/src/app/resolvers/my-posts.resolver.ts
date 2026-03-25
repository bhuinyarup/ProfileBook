import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { MyPost, PostService } from '../services/post';

export const myPostsResolver: ResolveFn<MyPost[]> = () => {
  return inject(PostService).getMyPosts().pipe(
    catchError((error) => {
      console.error(error);
      return of([]);
    })
  );
};
