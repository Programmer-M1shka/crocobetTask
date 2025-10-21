import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService, Todo, User } from '../data.service';


@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
  standalone:false
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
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
        this.loadUserTodos();
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.loading = false;
      }
    });
  }

  loadUserTodos(): void {
    this.dataService.getUserTodos(this.userId).subscribe({
      next: (data) => {
        this.todos = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading todos:', error);
        this.loading = false;
      }
    });
  }
}