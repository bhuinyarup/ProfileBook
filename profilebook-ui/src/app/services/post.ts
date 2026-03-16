import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  constructor(private http: HttpClient) {}

  getApprovedPosts(): Observable<any> {
    return this.http.get(`${API_BASE_URL}/Posts/approved`);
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
}