import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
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
  isSubmitting = false;

  constructor(private postService: PostService) {}

  createPost(form: NgForm) {
    if (form.invalid || this.isSubmitting) {
      form.control.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.postService.createPost({
      content: this.content.trim(),
      imageUrl: this.imageUrl
    }).subscribe({
      next: (res) => {
        this.message = res.message;
        this.isSubmitting = false;
        form.resetForm();
        this.content = '';
        this.imageUrl = null;
      },
      error: (err) => {
        this.message = err.error || 'Failed to create post';
        this.isSubmitting = false;
      }
    });
  }
}
