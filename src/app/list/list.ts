import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ListItem {
  id: number;
  text: string;
  done: boolean;
}

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class ListComponent {
  private nextId = 1;

  protected readonly items = signal<ListItem[]>([
    { id: this.nextId++, text: 'פריט 1', done: false },
    { id: this.nextId++, text: 'פריט 2', done: true },
    { id: this.nextId++, text: 'פריט 3', done: false }
  ]);

  protected newItemText = '';

  protected addItem(): void {
    const text = this.newItemText.trim();
    if (!text) {
      return;
    }
    this.items.update((list) => [...list, { id: this.nextId++, text, done: false }]);
    this.newItemText = '';
  }

  protected toggleItem(id: number): void {
    this.items.update((list) =>
      list.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }

  protected removeItem(id: number): void {
    this.items.update((list) => list.filter((item) => item.id !== id));
  }
}
