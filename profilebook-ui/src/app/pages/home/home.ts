import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth';
import { FeedPost, PostComment, PostService } from '../../services/post';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  posts: FeedPost[] = [];
  commentDrafts: Record<number, string> = {};
  likingPostIds = new Set<number>();
  submittingCommentIds = new Set<number>();
  feedbackMessage = '';

  constructor(
    private route: ActivatedRoute,
    private postService: PostService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.posts = this.route.snapshot.data['posts'] ?? [];
  }

  get totalLikes(): number {
    return this.posts.reduce((total, post) => total + post.likeCount, 0);
  }

  get totalComments(): number {
    return this.posts.reduce((total, post) => total + post.commentCount, 0);
  }

  toggleLike(post: FeedPost): void {
    if (!this.authService.getToken() || this.likingPostIds.has(post.postId)) {
      return;
    }

    this.feedbackMessage = '';
    this.likingPostIds.add(post.postId);

    this.postService.toggleLike(post.postId)
      .pipe(finalize(() => this.likingPostIds.delete(post.postId)))
      .subscribe({
        next: (response) => {
          post.isLikedByCurrentUser = response.isLiked;
          post.likeCount = response.likeCount;
        },
        error: () => {
          this.feedbackMessage = 'We could not update the like right now. Please try again.';
        }
      });
  }

  addComment(post: FeedPost): void {
    const rawComment = this.commentDrafts[post.postId] ?? '';
    const text = rawComment.trim();

    if (!this.authService.getToken() || !text || this.submittingCommentIds.has(post.postId)) {
      return;
    }

    this.feedbackMessage = '';
    this.submittingCommentIds.add(post.postId);

    this.postService.createComment({ postId: post.postId, text })
      .pipe(finalize(() => this.submittingCommentIds.delete(post.postId)))
      .subscribe({
        next: (response) => {
          post.commentCount = response.commentCount;
          post.comments = [response.comment, ...(post.comments ?? [])];
          this.commentDrafts[post.postId] = '';
        },
        error: () => {
          this.feedbackMessage = 'We could not publish the comment. Please try again.';
        }
      });
  }

  canSubmitComment(postId: number): boolean {
    return !!this.commentDrafts[postId]?.trim() && !this.submittingCommentIds.has(postId);
  }

  trackComment(_: number, comment: PostComment): number {
    return comment.commentId;
  }
}
