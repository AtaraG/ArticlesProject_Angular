import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

private router=inject(Router)  

userData = input.required<{id: string, name: string, email: string}>();

onViewProfile(){
  const userid=this.userData().id
  this.router.navigate(['/user',userid])
}
}
