import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-pending-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-posts.html',
  styleUrl: './pending-posts.css'
})
export class PendingPostsComponent implements OnInit {
  posts: any[] = [];

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPendingPosts();
  }

  loadPendingPosts() {
    this.postService.getPendingPosts().subscribe({
      next: (res) => this.posts = res,
      error: (err) => console.error(err)
    });
  }

  approve(id: number) {
    this.postService.updateStatus(id, 'Approved').subscribe(() => {
      this.loadPendingPosts();
    });
  }

  reject(id: number) {
    this.postService.updateStatus(id, 'Rejected').subscribe(() => {
      this.loadPendingPosts();
    });
  }
}