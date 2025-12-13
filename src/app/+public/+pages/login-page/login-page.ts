import { Component ,inject} from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  router = inject(Router);
  loginForm:LoginForm={
    username:'',
    password:'',
    keepMe:false
  }
  check(){

  }
}
interface LoginForm{
  username:string;
  password:string;
  keepMe:boolean;
}