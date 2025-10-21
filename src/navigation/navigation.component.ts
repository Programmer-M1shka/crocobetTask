import { Component } from '@angular/core';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css'],
  standalone:false
})
export class NavigationComponent {
  menuItems = [
    { label: 'მომხმარებლები', route: '/users' },
    { label: 'პოსტები', route: '/posts' },
    { label: 'აქციები', route: '/promotions' }
  ];
}