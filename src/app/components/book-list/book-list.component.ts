import { Component, ViewEncapsulation } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { SearchComponent } from '../search/search.component';
import { AsyncPipe, NgClass, NgForOf, NgIf, SlicePipe } from '@angular/common';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import { MatChip, MatChipSet } from '@angular/material/chips';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  selector: 'app-book-list',
  imports: [
    MatButton,
    SearchComponent,
    NgIf,
    MatCard,
    AsyncPipe,
    NgForOf,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    SlicePipe,
    MatChipSet,
    MatChip,
    MatCardActions,
    MatProgressSpinner,
    MatIcon,
    MatButtonToggleGroup,
    MatButtonToggle,
    NgClass,
    MatTooltip
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
  encapsulation: ViewEncapsulation.None
})
export class BookListComponent {
  books$!: Observable<Book[]>;
  viewMode: 'grid' | 'list' = 'grid';

  constructor(
    private bookService: BookService,
    private router: Router
  ) {
  }

  ngOnInit(): void {
    this.books$ = this.bookService.getAllBooks();
  }

  onSearchChange(searchTerm: string): void {
    this.books$ = this.bookService.searchBooks(searchTerm);
  }

  viewBookDetails(bookId: number): void {
    this.router.navigate(['/book', bookId]);
  }

  navigateToAddBook(): void {
    this.router.navigate(['/add-book']);
  }

  toggleViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }
}
