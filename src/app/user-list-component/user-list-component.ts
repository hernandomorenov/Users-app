import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-list-component',
  imports: [],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css'
})
export class UserListComponent {
  @Input()
  data: any = []

}
