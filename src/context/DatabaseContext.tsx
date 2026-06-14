import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- Entities (Adapted for React/TypeScript) ---
export interface User {
  id: number;
  name: string;
  surname: string;
  phone: string;
  tcNo?: string;
}

export interface Shelf {
  id: number;
  name: string;
  capacity: number;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  printYear: string | null;
  shelfId: number;
  sequenceNumber: number;
  damageNotes: string | null;
  isBorrowed: boolean;
  isDischarged: boolean;
  dischargeReason: string | null;
}

export interface LoanRecord {
  id: number;
  bookId: number;
  username: string; // Keep this for now for LoanRecord consistency
  borrowDate: string;
  returnDate: string | null;
  status: string;
}

export interface BookQuote {
  id: number;
  bookId: number;
  username: string;
  quoteText: string;
  pageNumber: number;
  date: string;
}

interface DatabaseContextType {
  shelves: Shelf[];
  books: Book[];
  loanRecords: LoanRecord[];
  users: User[];
  addShelf: (name: string, capacity: number) => void;
  updateShelf: (id: number, name: string) => void;
  deleteShelf: (id: number) => void;
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: number, updates: Partial<Book>) => void;
  deleteBook: (id: number) => void;
  updateLoanRecord: (id: number, updates: Partial<LoanRecord>) => void;
  addUser: (user: Omit<User, 'id'>) => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const DatabaseProvider = ({ children }: { children: ReactNode }) => {
  const [shelves, setShelves] = useState<Shelf[]>([
    { id: 1, name: 'Raf A', capacity: 20 },
    { id: 2, name: 'Raf B', capacity: 20 },
    { id: 3, name: 'Raf C', capacity: 30 },
    { id: 4, name: 'Raf D', capacity: 30 },
    { id: 5, name: 'Raf E', capacity: 50 },
  ]);

  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'Ahmet', surname: 'Yılmaz', phone: '5550001122', tcNo: '12345678901' },
    { id: 2, name: 'Ayşe', surname: 'Kaya', phone: '5550003344', tcNo: '10987654321' },
  ]);

  const [books, setBooks] = useState<Book[]>([
    { id: 1, title: 'İnce Memed', author: 'Yaşar Kemal', printYear: '1955', shelfId: 1, sequenceNumber: 1, damageNotes: null, isBorrowed: true, isDischarged: false, dischargeReason: null },
    { id: 2, title: 'Kürk Mantolu Madonna', author: 'Sabahattin Ali', printYear: '1943', shelfId: 2, sequenceNumber: 1, damageNotes: null, isBorrowed: false, isDischarged: false, dischargeReason: null },
    { id: 3, title: 'Saatleri Ayarlama Enstitüsü', author: 'Ahmet Hamdi Tanpınar', printYear: '1961', shelfId: 1, sequenceNumber: 2, damageNotes: null, isBorrowed: true, isDischarged: false, dischargeReason: null }
  ]);

  const [loanRecords, setLoanRecords] = useState<LoanRecord[]>([
    { id: 1, bookId: 1, username: 'Ahmet Yılmaz', borrowDate: '2026-05-10', returnDate: '2026-06-03', status: 'active' },
    { id: 2, bookId: 3, username: 'Ayşe Kaya', borrowDate: '2026-05-01', returnDate: '2026-05-25', status: 'overdue' },
  ]);

  const addShelf = (name: string, capacity: number) => {
    const newShelf = { id: Date.now(), name, capacity };
    setShelves([newShelf, ...shelves]);
  };

  const updateShelf = (id: number, name: string) => {
    setShelves(prev => prev.map(shelf => shelf.id === id ? { ...shelf, name } : shelf));
  };

  const deleteShelf = (id: number) => {
    setShelves(prev => prev.filter(shelf => shelf.id !== id));
  };

  const addBook = (bookData: Omit<Book, 'id'>) => {
    const newBook = { ...bookData, id: Date.now() };
    setBooks([...books, newBook]);
  };

  const updateBook = (id: number, updates: Partial<Book>) => {
    setBooks(prev => prev.map(book => book.id === id ? { ...book, ...updates } : book));
  };

  const deleteBook = (id: number) => {
    setBooks(prev => prev.filter(book => book.id !== id));
  };

  const updateLoanRecord = (id: number, updates: Partial<LoanRecord>) => {
    setLoanRecords(prev => prev.map(record => record.id === id ? { ...record, ...updates } : record));
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser = { ...userData, id: Date.now() };
    setUsers([...users, newUser]);
  };

  return (
    <DatabaseContext.Provider value={{ shelves, books, loanRecords, users, addShelf, updateShelf, deleteShelf, addBook, updateBook, deleteBook, updateLoanRecord, addUser }}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
};
