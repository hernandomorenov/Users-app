import { UserListComponent } from './user-list-component/user-list-component';
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './service/user-service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { userInterface } from './interfaces/userInterface';

@Component({
  
  selector: 'app-root',
  imports: [RouterOutlet, UserListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit{

  

  constructor (private userService: UserService){}

  ngOnInit(): void {
    this.Datos();
  } 

  userList: userInterface[]=[];

  Datos(){
    this.userService.getData().subscribe(res => {
      this.userList = res.users;
      console.log(this.userList)
    });
  }
  
 
  }
