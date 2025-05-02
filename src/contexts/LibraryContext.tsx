import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Book, Category, User, FilterOption, SortOption } from '../types';
import { books as initialBooks, categories as initialCategories, users as initialUsers } from '../data/mockData';
import { toast } from 'sonner';

interface LibraryContextType {
  books: Book[];
  categories: Category[];
  users: User[];
  filteredBooks: Book[];
  filter: FilterOption;
  sort: SortOption;
  searchQuery: string;
  selectedCategories: string[];
  setFilter: (filter: FilterOption) => void;
  setSort: (sort: SortOption) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategories: (categories: string[]) => void;
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (book: Book) => void;
  deleteBook: (id: string) => void;
  borrowBook: (bookId: string, userId: string) => void;
  returnBook: (bookId: string) => void;
  getBookById: (id: string) => Book | undefined;
  getUserById: (id: string) => User | undefined;
  getUserByStudentId: (studentId: string) => User | undefined;
  getUserByCardId: (cardId: string) => User | undefined;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};

interface LibraryProviderProps {
  children: ReactNode;
}

export const LibraryProvider = ({ children }: LibraryProviderProps) => {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [categories] = useState<Category[]>(initialCategories);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [filter, setFilter] = useState<FilterOption>('all');
  const [sort, setSort] = useState<SortOption>('title');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Get a book by ID
  const getBookById = (id: string) => books.find(book => book.id === id);

  // Get a user by ID
  const getUserById = (id: string) => users.find(user => user.id === id);
  
  // Get a user by student ID
  const getUserByStudentId = (studentId: string) => 
    users.find(user => user.studentId === studentId);
    
  // Get a user by card ID
  const getUserByCardId = (cardId: string) => 
    users.find(user => user.cardId === cardId);

  // Filter and sort books based on current criteria
  const filteredBooks = books
    .filter(book => {
      // Filter by availability
      if (filter === 'available' && !book.available) return false;
      if (filter === 'borrowed' && book.available) return false;
      
      // Filter by search query
      if (searchQuery && 
          !book.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !book.author.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Filter by selected categories
      if (selectedCategories.length > 0 && 
          !selectedCategories.some(category => book.categories.includes(category))) {
        return false;
      }
      
      return true;
    })
    .sort((a, b) => {
      // Sort books
      if (sort === 'title') return a.title.localeCompare(b.title);
      if (sort === 'author') return a.author.localeCompare(b.author);
      if (sort === 'publishedDate') {
        return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
      }
      // Default to title
      return a.title.localeCompare(b.title);
    });

  // Add a new book
  const addBook = (book: Omit<Book, 'id'>) => {
    const newBook = {
      ...book,
      id: `book-${Date.now()}`,
    };
    setBooks([...books, newBook as Book]);
    toast.success('Book added successfully');
  };

  // Update an existing book
  const updateBook = (updatedBook: Book) => {
    setBooks(books.map(book => 
      book.id === updatedBook.id ? updatedBook : book
    ));
    toast.success('Book updated successfully');
  };

  // Delete a book
  const deleteBook = (id: string) => {
    setBooks(books.filter(book => book.id !== id));
    toast.success('Book removed successfully');
  };

  // Borrow a book
  const borrowBook = (bookId: string, userId: string) => {
    const user = getUserById(userId);
    const book = getBookById(bookId);
    
    if (!user || !book) {
      toast.error('Book or user not found');
      return;
    }
    
    // Check if user has reached borrowing limit
    if (user.borrowLimit !== undefined && user.borrowedBooks.length >= user.borrowLimit) {
      toast.error(`${user.name} has reached their borrowing limit (${user.borrowLimit} books)`);
      return;
    }
    
    const today = new Date();
    const dueDate = new Date(today);
    
    // Set due date based on user role
    if (user.role === 'faculty') {
      dueDate.setDate(today.getDate() + 30); // 30 days for faculty
    } else if (user.role === 'student') {
      dueDate.setDate(today.getDate() + 14); // 14 days for students
    } else {
      dueDate.setDate(today.getDate() + 21); // 21 days for others
    }
    
    // Update book
    setBooks(books.map(book => 
      book.id === bookId 
        ? { 
            ...book, 
            available: false, 
            borrowerId: userId,
            borrowerCardId: user.cardId, // Store card ID with the book
            dueDate: dueDate.toISOString().split('T')[0]
          } 
        : book
    ));
    
    // Update user
    setUsers(users.map(user => 
      user.id === userId
        ? { ...user, borrowedBooks: [...user.borrowedBooks, bookId] }
        : user
    ));
    
    toast.success(`Book borrowed successfully. Due: ${dueDate.toLocaleDateString()}`);
  };

  // Return a book
  const returnBook = (bookId: string) => {
    const book = books.find(b => b.id === bookId);
    if (!book || book.available) return;
    
    // Update book
    setBooks(books.map(book => 
      book.id === bookId 
        ? { 
            ...book, 
            available: true, 
            borrowerId: undefined, 
            borrowerCardId: undefined, // Clear the card ID
            dueDate: undefined
          } 
        : book
    ));
    
    // Update user
    if (book.borrowerId) {
      setUsers(users.map(user => 
        user.id === book.borrowerId
          ? { ...user, borrowedBooks: user.borrowedBooks.filter(id => id !== bookId) }
          : user
      ));
    }
    
    toast.success('Book returned successfully');
  };

  return (
    <LibraryContext.Provider
      value={{
        books,
        categories,
        users,
        filteredBooks,
        filter,
        sort,
        searchQuery,
        selectedCategories,
        setFilter,
        setSort,
        setSearchQuery,
        setSelectedCategories,
        addBook,
        updateBook,
        deleteBook,
        borrowBook,
        returnBook,
        getBookById,
        getUserById,
        getUserByStudentId,
        getUserByCardId,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};
