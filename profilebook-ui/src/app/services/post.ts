import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';

export interface PostComment {
  commentId: number;
  postId?: number;
  text: string;
  createdAt: string;
  username: string;
  fullName: string;
}

export interface FeedPost {
  postId: number;
  content: string;
  imageUrl?: string | null;
  createdAt: string;
  username: string;
  fullName: string;
  likeCount: number;
  commentCount: number;
  isLikedByCurrentUser: boolean;
  comments: PostComment[];
}

export interface MyPost {
  postId: number;
  content: string;
  imageUrl?: string | null;
  status: 'Approved' | 'Pending' | 'Rejected';
  createdAt: string;
  canEdit: boolean;
  canDelete: boolean;
}

export interface PendingPost {
  postId: number;
  content: string;
  imageUrl?: string | null;
  createdAt: string;
  username: string;
  fullName: string;
}

interface ToggleLikeResponse {
  message: string;
  isLiked: boolean;
  likeCount: number;
}

interface CreateCommentPayload {
  postId: number;
  text: string;
}

interface CreateCommentResponse {
  message: string;
  commentCount: number;
  comment: PostComment;
}

interface CreatePostPayload {
  content: string;
  imageUrl?: string | null;
}

interface UpdatePostResponse {
  message: string;
  post: MyPost;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {
  constructor(private http: HttpClient) {}

  getApprovedPosts(): Observable<FeedPost[]> {
    return this.http.get<FeedPost[]>(`${API_BASE_URL}/Posts/approved`);
  }

  createPost(data: CreatePostPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${API_BASE_URL}/Posts`, data);
  }

  getMyPosts(): Observable<MyPost[]> {
    return this.http.get<MyPost[]>(`${API_BASE_URL}/Posts/mine`);
  }

  getPendingPosts(): Observable<PendingPost[]> {
    return this.http.get<PendingPost[]>(`${API_BASE_URL}/Posts/pending`);
  }

  updateStatus(id: number, status: string): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${API_BASE_URL}/Posts/${id}/status`, { status });
  }

  updatePost(id: number, payload: CreatePostPayload): Observable<UpdatePostResponse> {
    return this.http.put<UpdatePostResponse>(`${API_BASE_URL}/Posts/${id}`, payload);
  }

  deletePost(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${API_BASE_URL}/Posts/${id}`);
  }

  toggleLike(postId: number): Observable<ToggleLikeResponse> {
    return this.http.post<ToggleLikeResponse>(`${API_BASE_URL}/Likes/toggle/${postId}`, {});
  }

  createComment(payload: CreateCommentPayload): Observable<CreateCommentResponse> {
    return this.http.post<CreateCommentResponse>(`${API_BASE_URL}/Comments`, payload);
  }
}
