import { UserListComponent } from './user-list-component/user-list-component';
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './service/user-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClient],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{

  constructor (private userService: UserService){}

  ngOnInit(): void {
    this.Datos();
  } 

  data: any[] =[];

  Datos(){
    this.userService.getData().subscribe(data => {
      this.data = data;
      console.log(this.data)
    });
  }
 
  }
