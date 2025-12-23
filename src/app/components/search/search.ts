import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {
  searchQuery = '';

  @Output() searchEvent = new EventEmitter<string>();

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.searchEvent.emit(this.searchQuery.trim());
    }
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.searchEvent.emit('');
  }
}
