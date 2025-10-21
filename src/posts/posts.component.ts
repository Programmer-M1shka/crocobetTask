import { Component, OnInit } from '@angular/core';
import { DataService, Post, User } from '../data.service';


@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css'],
  standalone:false
})
export class PostsComponent implements OnInit {
  posts: Post[] = [];
  users: User[] = [];
  loading: boolean = true;
  selectedPost: Post | null = null;
  showModal: boolean = false;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    
    this.dataService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loadPosts();
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading = false;
      }
    });
  }

  loadPosts(): void {
    this.dataService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading posts:', error);
        this.loading = false;
      }
    });
  }

  getUserName(userId: number): string {
    const user = this.users.find(u => u.id === userId);
    return user ? user.name : 'უცნობი';
  }

  viewDetails(post: Post): void {
    this.selectedPost = post;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedPost = null;
  }
}