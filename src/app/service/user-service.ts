import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  private API_URL: string ='https://dummyjson.com/users' 
 

  constructor (private httpClient: HttpClient){  }
  
  public getData (): Observable <any>{
    return this.httpClient.get(this.API_URL);
  }
}


