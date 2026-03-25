import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MyPost, PostService } from '../../services/post';

@Component({
  selector: 'app-my-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-posts.html',
  styleUrl: './my-posts.css'
})
export class MyPostsComponent implements OnInit {
  posts: MyPost[] = [];
  editingPostId: number | null = null;
  editContent = '';
  editImageUrl = '';
  message = '';
  busyPostIds = new Set<number>();

  constructor(private route: ActivatedRoute, private postService: PostService) {}

  ngOnInit(): void {
    this.posts = this.route.snapshot.data['posts'] ?? [];
  }

  startEdit(post: MyPost): void {
    this.editingPostId = post.postId;
    this.editContent = post.content;
    this.editImageUrl = post.imageUrl ?? '';
    this.message = '';
  }

  cancelEdit(): void {
    this.editingPostId = null;
    this.editContent = '';
    this.editImageUrl = '';
  }

  saveEdit(post: MyPost): void {
    if (!this.editContent.trim() || this.editContent.trim().length < 10 || this.busyPostIds.has(post.postId)) {
      return;
    }

    this.busyPostIds.add(post.postId);
    this.postService.updatePost(post.postId, {
      content: this.editContent.trim(),
      imageUrl: this.editImageUrl.trim() || null
    }).subscribe({
      next: (response) => {
        const index = this.posts.findIndex((item) => item.postId === post.postId);
        if (index >= 0) {
          this.posts[index] = response.post;
        }
        this.cancelEdit();
        this.message = response.message;
        this.busyPostIds.delete(post.postId);
      },
      error: (err) => {
        this.message = err.error || 'Unable to update the post.';
        this.busyPostIds.delete(post.postId);
      }
    });
  }

  deletePost(post: MyPost): void {
    if (this.busyPostIds.has(post.postId)) {
      return;
    }

    this.busyPostIds.add(post.postId);
    this.postService.deletePost(post.postId).subscribe({
      next: (response) => {
        this.posts = this.posts.filter((item) => item.postId !== post.postId);
        if (this.editingPostId === post.postId) {
          this.cancelEdit();
        }
        this.message = response.message;
        this.busyPostIds.delete(post.postId);
      },
      error: (err) => {
        this.message = err.error || 'Unable to delete the post.';
        this.busyPostIds.delete(post.postId);
      }
    });
  }
}
