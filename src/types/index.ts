
export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  isbn: string;
  publishedDate: string;
  publisher: string;
  pageCount: number;
  categories: string[];
  language: string;
  available: boolean;
  location: string;
  dueDate?: string;
  borrowerId?: string;
  // Add borrower ID card number
  borrowerCardId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty' | 'librarian' | 'admin';
  borrowedBooks: string[];
  studentId?: string;
  // Add card ID field
  cardId?: string;
  department?: string;
  borrowLimit?: number;
}

export interface Category {
  id: string;
  name: string;
}

export type SortOption = 'title' | 'author' | 'publishedDate' | 'popularity';
export type FilterOption = 'all' | 'available' | 'borrowed';

