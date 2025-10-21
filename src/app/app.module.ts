import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from '../footer/footer.component';
import { NavigationComponent } from '../navigation/navigation.component';
import { PostDetailModalComponent } from '../post-detail-modal/post-detail-modal.component';
import { PostsComponent } from '../posts/posts.component';
import { PromotionsComponent } from '../promotions/promotions.component';
import { TodoListComponent } from '../todo-list/todo-list.component';
import { UserPostsComponent } from '../user-posts/user-posts.component';
import { UsersComponent } from '../users/users.component';
import { HeaderComponent } from '../header/header.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    NavigationComponent,
    FooterComponent,
    UsersComponent,
    PostsComponent,
    UserPostsComponent,
    TodoListComponent,
    PromotionsComponent,
    PostDetailModalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }