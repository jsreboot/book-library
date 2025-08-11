import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book.service';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatChip, MatChipSet } from '@angular/material/chips';
import { AsyncPipe, NgIf } from '@angular/common';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-detail',
  imports: [
    MatIcon,
    MatCard,
    ReactiveFormsModule,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatIconButton,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatChipSet,
    MatChip,
    NgIf,
    AsyncPipe,
    MatProgressSpinner
  ],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css'
})
export class BookDetailComponent {
  book$!: Observable<Book | undefined>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) {
  }

  ngOnInit(): void {
    const bookId = Number(this.route.snapshot.paramMap.get('id'));
    this.book$ = this.bookService.getBookById(bookId);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

}
