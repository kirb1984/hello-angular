import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { Person } from './person';

@Component({
  selector: 'app-root',
  imports: [MatButtonModule, MatCardModule, MatInputModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly person = new Person('Michael', 'Vayner', 'mv9335@pb.amalnet.k12.il', 19);

  protected readonly counter = signal(0);

  protected increment() {
    this.counter.update((x) => x + 1);
  }

  protected decrement() {
    this.counter.update((x) => x - 1);
  }
}
