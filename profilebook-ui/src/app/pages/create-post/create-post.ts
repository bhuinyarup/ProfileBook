import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css'
})
export class CreatePostComponent {
  content = '';
  imageUrl: string | null = null;
  message = '';

  constructor(private postService: PostService) {}

  createPost() {
    this.postService.createPost({
      content: this.content,
      imageUrl: this.imageUrl
    }).subscribe({
      next: (res: any) => {
        this.message = res.message;
        this.content = '';
        this.imageUrl = null;
      },
      error: (err) => {
        this.message = err.error || 'Failed to create post';
      }
    });
  }
}
