import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-my-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-posts.html',
  styleUrl: './my-posts.css'
})
export class MyPostsComponent implements OnInit {
  posts: any[] = [];

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.postService.getMyPosts().subscribe({
      next: (res) => this.posts = res,
      error: (err) => console.error(err)
    });
  }
}