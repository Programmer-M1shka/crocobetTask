import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from '../users/users.component';
import { PostsComponent } from '../posts/posts.component';
import { UserPostsComponent } from '../user-posts/user-posts.component';
import { TodoListComponent } from '../todo-list/todo-list.component';
import { PromotionsComponent } from '../promotions/promotions.component';


const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UsersComponent },
  { path: 'posts', component: PostsComponent },
  { path: 'user-posts/:userId', component: UserPostsComponent },
  { path: 'todo-list/:userId', component: TodoListComponent },
  { path: 'promotions', component: PromotionsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }