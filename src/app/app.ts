import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Components/header/header';
import { Users } from './Pages/users/users';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Users],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('new-app');

  
}
