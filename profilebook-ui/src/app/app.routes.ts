import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { HomeComponent } from './pages/home/home';
import { CreatePostComponent } from './pages/create-post/create-post';
import { MyPostsComponent } from './pages/my-posts/my-posts';
import { PendingPostsComponent } from './pages/pending-posts/pending-posts';
import { adminGuard, authGuard } from './guards/auth-guard';
import { homePostsResolver } from './resolvers/home-posts.resolver';
import { myPostsResolver } from './resolvers/my-posts.resolver';

export const routes: Routes = [
  { path: '', component: HomeComponent, resolve: { posts: homePostsResolver } },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'create-post', component: CreatePostComponent, canActivate: [authGuard] },
  { path: 'my-posts', component: MyPostsComponent, canActivate: [authGuard], resolve: { posts: myPostsResolver } },
  { path: 'pending-posts', component: PendingPostsComponent, canActivate: [adminGuard] }
];
