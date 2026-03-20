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

@Injectable({
  providedIn: 'root'
})
export class PostService {
  constructor(private http: HttpClient) {}

  getApprovedPosts(): Observable<FeedPost[]> {
    return this.http.get<FeedPost[]>(`${API_BASE_URL}/Posts/approved`);
  }

  createPost(data: any): Observable<any> {
    return this.http.post(`${API_BASE_URL}/Posts`, data);
  }

  getMyPosts(): Observable<any> {
    return this.http.get(`${API_BASE_URL}/Posts/mine`);
  }

  getPendingPosts(): Observable<any> {
    return this.http.get(`${API_BASE_URL}/Posts/pending`);
  }

  updateStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${API_BASE_URL}/Posts/${id}/status`, { status });
  }

  toggleLike(postId: number): Observable<ToggleLikeResponse> {
    return this.http.post<ToggleLikeResponse>(`${API_BASE_URL}/Likes/toggle/${postId}`, {});
  }

  createComment(payload: CreateCommentPayload): Observable<CreateCommentResponse> {
    return this.http.post<CreateCommentResponse>(`${API_BASE_URL}/Comments`, payload);
  }
}
