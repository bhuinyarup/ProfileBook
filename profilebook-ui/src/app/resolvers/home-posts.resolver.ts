import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { PostService } from '../services/post';

export const homePostsResolver: ResolveFn<any[]> = () => {
  return inject(PostService).getApprovedPosts().pipe(
    catchError((error) => {
      console.error(error);
      return of([]);
    })
  );
};
