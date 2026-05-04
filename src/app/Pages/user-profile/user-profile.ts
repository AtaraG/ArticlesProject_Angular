import { Component, computed, inject, input } from '@angular/core';
import { UsersService } from '../../Services/users-service';
import { RouterLink } from '@angular/router';
import { ProgressService } from '../../Services/progress-service';

@Component({
  selector: 'app-user-profile',
  imports: [RouterLink],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  private usersService = inject(UsersService);
  private progressService=inject(ProgressService)

  Userid = input.required<string>();

  currentUser = computed(() => {
    return this.usersService.getUserById(this.Userid())});
  

  isCompletedRead = computed(() => {
  return this.progressService.isUserCompletedRead(this.Userid())();
  });


}
