import { Component ,signal , inject} from '@angular/core';
import { APIService } from '../service/blogAPI.service';
import {BlogModel} from '../models/blog.model'

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  blogs = signal<BlogModel[]>([]);
  productService = inject(APIService);
  constructor(){
    
  }

  ngOnInit(): void {
    this.getBlogs()
  }
  
  getBlogs(){
    this.productService.apiGetBlogs().subscribe({
      next:(data:any)=>{
        this.blogs.set(data?.posts || []);
        console.log(this.blogs())
      },
      error:(err)=>{
        console.error(err.message);
      },
      complete:()=>{
        console.log("I am complete")
      }
    })
  }
}