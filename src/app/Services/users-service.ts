import { Injectable, signal } from '@angular/core';
import { FakeUser } from '../Data/users-fake-data';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  
  private usersSignal = signal(FakeUser);

  users = this.usersSignal.asReadonly();

  getAllUsers(){
    return this.users
  }

  getUserById(id: string) {
  return this.users().find(u => u.id === id);
}
}
