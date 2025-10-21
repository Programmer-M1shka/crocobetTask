import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService, Post, User } from '../data.service';


@Component({
  selector: 'app-user-posts',
  templateUrl: './user-posts.component.html',
  styleUrls: ['./user-posts.component.css'],
  standalone:false
})
export class UserPostsComponent implements OnInit {
  posts: Post[] = [];
  user: User | null = null;
  loading: boolean = true;
  userId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.userId = +params['userId'];
      this.loadUserData();
    });
  }

  loadUserData(): void {
    this.loading = true;
    
    this.dataService.getUserById(this.userId).subscribe({
      next: (user) => {
        this.user = user;
        this.loadUserPosts();
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.loading = false;
      }
    });
  }

  loadUserPosts(): void {
    this.dataService.getUserPosts(this.userId).subscribe({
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
}