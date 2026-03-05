import { HttpClient } from '@angular/common/http';
import { BlogModel } from '../models/blog.model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class APIService {
  constructor(private http: HttpClient) {

  }
  apiGetBlogs() {
    return this.http.get('https://dummyjson.com/posts');
  }
}