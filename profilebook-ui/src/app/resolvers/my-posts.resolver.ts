import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { PostService } from '../services/post';

export const myPostsResolver: ResolveFn<any[]> = () => {
  return inject(PostService).getMyPosts().pipe(
    catchError((error) => {
      console.error(error);
      return of([]);
    })
  );
};
