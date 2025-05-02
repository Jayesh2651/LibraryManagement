import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, Edit, BookOpen, Calendar, Hash, Bookmark, Building, Globe } from 'lucide-react';
import StudentIdInput from './StudentIdInput';

const BookDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getBookById, borrowBook, returnBook, deleteBook, users } = useLibrary();
  
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [confirmingAction, setConfirmingAction] = useState(false);
  const [actionType, setActionType] = useState<'borrow' | 'return'>('borrow');
  
  const book = getBookById(id || '');
  
  // Find borrower details if the book is borrowed
  const borrower = book && !book.available && book.borrowerId 
    ? users.find(u => u.id === book.borrowerId)
    : undefined;
  
  if (!book) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Book not found</h2>
        <Button onClick={() => navigate('/books')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Books
        </Button>
      </div>
    );
  }
  
  const handleBorrow = () => {
    setActionType('borrow');
    setConfirmingAction(true);
  };
  
  const handleReturn = () => {
    setActionType('return');
    setConfirmingAction(true);
  };
  
  const confirmBorrow = (userId: string) => {
    borrowBook(book.id, userId);
    setConfirmingAction(false);
  };
  
  const confirmReturn = () => {
    returnBook(book.id);
    setConfirmingAction(false);
  };
  
  const handleDelete = () => {
    setConfirmingDelete(true);
  };
  
  const confirmDelete = () => {
    deleteBook(book.id);
    setConfirmingDelete(false);
    navigate('/books');
  };
  
  return (
    <div className="container mx-auto p-4 animate-fade-in">
      <Button variant="ghost" onClick={() => navigate('/books')} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Books
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <img
              src={book.coverImage}
              alt={`${book.title} cover`}
              className="w-full object-cover aspect-[2/3]"
            />
          </Card>
          
          <div className="mt-6 space-y-3">
            <Button
              className="w-full"
              variant={book.available ? "default" : "outline"}
              disabled={!book.available}
              onClick={handleBorrow}
            >
              Borrow Book
            </Button>
            
            <Button
              className="w-full"
              variant={!book.available ? "default" : "outline"}
              disabled={book.available}
              onClick={handleReturn}
            >
              Return Book
            </Button>
            
            <Link to={`/edit-book/${book.id}`}>
              <Button className="w-full" variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit Book
              </Button>
            </Link>
            
            <Button className="w-full" variant="destructive" onClick={handleDelete}>
              Delete Book
            </Button>
          </div>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
            <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {book.categories.map(categoryId => (
                <Badge key={categoryId} variant="secondary">
                  {categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}
                </Badge>
              ))}
              
              <Badge variant={book.available ? "outline" : "outline"} className={book.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                {book.available ? "Available" : "Checked Out"}
              </Badge>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-bold mb-3">Description</h2>
            <p className="text-muted-foreground">{book.description}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-library-amber" />
              <span className="text-sm text-muted-foreground">Pages: {book.pageCount}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-library-amber" />
              <span className="text-sm text-muted-foreground">Published: {new Date(book.publishedDate).toLocaleDateString()}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Hash className="h-5 w-5 text-library-amber" />
              <span className="text-sm text-muted-foreground">ISBN: {book.isbn}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Building className="h-5 w-5 text-library-amber" />
              <span className="text-sm text-muted-foreground">Publisher: {book.publisher}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-library-amber" />
              <span className="text-sm text-muted-foreground">Language: {book.language}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-library-amber" />
              <span className="text-sm text-muted-foreground">Location: {book.location}</span>
            </div>
          </div>
          
          {!book.available && book.dueDate && (
            <div className="p-4 bg-muted rounded-md">
              <p className="text-sm font-medium mb-1">
                This book is currently checked out and due back by <span className="font-semibold">{new Date(book.dueDate).toLocaleDateString()}</span>.
              </p>
              
              {borrower && (
                <div className="text-sm">
                  <p>Borrower: {borrower.name}</p>
                  {book.borrowerCardId && (
                    <p className="text-muted-foreground">ID Card: {book.borrowerCardId}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={confirmingDelete} onOpenChange={setConfirmingDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{book.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmingDelete(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Borrow/Return Confirmation Dialog */}
      <Dialog open={confirmingAction} onOpenChange={setConfirmingAction}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === 'borrow' ? 'Borrow Book' : 'Return Book'}
            </DialogTitle>
            <DialogDescription>
              {actionType === 'borrow'
                ? `Enter student ID or scan ID card to borrow "${book.title}"`
                : `Do you want to return "${book.title}"?`}
            </DialogDescription>
          </DialogHeader>
          
          {actionType === 'borrow' ? (
            <StudentIdInput 
              bookId={book.id} 
              onBorrow={confirmBorrow} 
              onCancel={() => setConfirmingAction(false)}
            />
          ) : (
            <DialogFooter>
              <Button variant="outline" onClick={() => setConfirmingAction(false)}>
                Cancel
              </Button>
              <Button onClick={confirmReturn}>
                Confirm Return
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BookDetails;
