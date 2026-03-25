import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingPost, PostService } from '../../services/post';

@Component({
  selector: 'app-pending-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-posts.html',
  styleUrl: './pending-posts.css'
})
export class PendingPostsComponent implements OnInit {
  posts: PendingPost[] = [];
  message = '';
  busyPostIds = new Set<number>();

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPendingPosts();
  }

  loadPendingPosts() {
    this.postService.getPendingPosts().subscribe({
      next: (res) => this.posts = res,
      error: (err) => {
        this.message = err.error || 'Unable to load pending posts.';
      }
    });
  }

  approve(id: number) {
    this.busyPostIds.add(id);
    this.postService.updateStatus(id, 'Approved').subscribe({
      next: () => {
        this.message = 'Post approved successfully.';
        this.busyPostIds.delete(id);
        this.loadPendingPosts();
      },
      error: () => {
        this.message = 'Unable to approve the post.';
        this.busyPostIds.delete(id);
      }
    });
  }

  reject(id: number) {
    this.busyPostIds.add(id);
    this.postService.updateStatus(id, 'Rejected').subscribe({
      next: () => {
        this.message = 'Post rejected successfully.';
        this.busyPostIds.delete(id);
        this.loadPendingPosts();
      },
      error: () => {
        this.message = 'Unable to reject the post.';
        this.busyPostIds.delete(id);
      }
    });
  }
}
