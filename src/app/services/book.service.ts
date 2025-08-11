import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Book } from '../models/book.model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private booksSubject = new BehaviorSubject<Book[]>([]);
  public books$ = this.booksSubject.asObservable();
  private nextId = 16;

  constructor(private http: HttpClient) {
    this.loadBooks();
  }

  private loadBooks(): void {
    this.http.get<Book[]>('/books.json').subscribe({
      next: (books) => {
        console.log('Книги загружены успешно:', books);
        this.booksSubject.next(books);
        this.nextId = Math.max(...books.map(b => b.id)) + 1;
      },
      error: (error) => {
        console.error('Ошибка загрузки книг:', error);
        this.booksSubject.next([]);
      }
    });
  }

  getAllBooks(): Observable<Book[]> {
    return this.books$;
  }

  getBookById(id: number): Observable<Book | undefined> {
    return this.books$.pipe(
      map(books => books.find(book => book.id === id))
    );
  }

  addBook(book: Omit<Book, 'id'>): void {
    const newBook: Book = {
      ...book,
      id: this.nextId++
    };

    const currentBooks = this.booksSubject.value;
    this.booksSubject.next([...currentBooks, newBook]);
  }

  searchBooks(searchTerm: string): Observable<Book[]> {
    return this.books$.pipe(
      map(books => {
        if (!searchTerm.trim()) {
          return books;
        }
        const term = searchTerm.toLowerCase().trim();
        return books.filter(book =>
          book.title.toLowerCase().includes(term) ||
          book.author.toLowerCase().includes(term)
        );
      })
    );
  }
}
