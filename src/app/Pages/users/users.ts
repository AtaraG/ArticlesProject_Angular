import { Component, inject } from '@angular/core';
import { UsersService } from '../../Services/users-service';
import { User } from '../../Components/user/user';

@Component({
  selector: 'app-users',
  imports: [User],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {

  private usersService=inject(UsersService)

  userslist=this.usersService.getAllUsers();
}
