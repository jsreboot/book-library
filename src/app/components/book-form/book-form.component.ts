import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCard, MatCardActions, MatCardContent } from '@angular/material/card';
import { MatError, MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { NgIf } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { BookService } from '../../services/book.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-book-form',
  imports: [
    MatIconButton,
    MatIcon,
    ReactiveFormsModule,
    MatCard,
    MatCardContent,
    MatFormField,
    MatFormField,
    MatLabel,
    MatInput,
    MatError,
    NgIf,
    MatFormField,
    MatLabel,
    MatButton,
    MatCardActions
  ],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.css'
})
export class BookFormComponent {
  bookForm: FormGroup;
  currentYear = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required]],
      author: ['', [Validators.required]],
      description: ['', [Validators.required]],
      publishedYear: ['', [
        Validators.required,
        Validators.min(1000),
        Validators.max(this.currentYear)
      ]],
      genre: ['', [Validators.required]],
      isbn: ['']
    });
  }

  onSubmit(): void {
    if (this.bookForm.valid) {
      const bookData = this.bookForm.value;
      this.bookService.addBook(bookData);

      this.snackBar.open('Книга успешно добавлена!', 'Закрыть', {
        duration: 3000,
        verticalPosition: 'top'
      });

      this.router.navigate(['/']);
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

}
