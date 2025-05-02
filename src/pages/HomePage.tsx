
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import BookCard from '@/components/BookCard';
import { Book, Search, PlusCircle } from 'lucide-react';

const HomePage = () => {
  const { books } = useLibrary();
  const [visibleBooks, setVisibleBooks] = useState(3);
  
  const availableBooks = books.filter(book => book.available);
  const recentlyAdded = [...books].sort((a, b) => 
    new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  ).slice(0, visibleBooks);

  return (
    <div className="container mx-auto p-4 animate-fade-in">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-library-paper to-library-cream rounded-lg p-8 md:p-12 shadow-md">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-library-brown mb-4">
              Welcome to LibraryManager
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Browse, borrow, and manage your library collection with ease.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to="/books">
                  <Book className="mr-2 h-5 w-5" />
                  Browse Books
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/add-book">
                  <PlusCircle className="mr-2 h-5 w-5" />
                  Add New Book
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <div className="bg-library-amber/10 rounded-full p-3 mb-4">
              <Book className="h-8 w-8 text-library-amber" />
            </div>
            <h3 className="text-2xl font-bold">{books.length}</h3>
            <p className="text-muted-foreground">Total Books</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <div className="bg-green-100 rounded-full p-3 mb-4">
              <Book className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold">{availableBooks.length}</h3>
            <p className="text-muted-foreground">Available Books</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <div className="bg-red-100 rounded-full p-3 mb-4">
              <Book className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold">{books.length - availableBooks.length}</h3>
            <p className="text-muted-foreground">Checked Out</p>
          </CardContent>
        </Card>
      </section>

      {/* Recently Added Books Section */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Recently Added</h2>
          <Button asChild variant="ghost">
            <Link to="/books">
              View All
              <Search className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {recentlyAdded.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
        
        {recentlyAdded.length < books.length && (
          <div className="mt-6 text-center">
            <Button 
              variant="outline" 
              onClick={() => setVisibleBooks(prev => prev + 3)}
            >
              Load More
            </Button>
          </div>
        )}
      </section>

      {/* Quick Actions Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Browse Collection</h3>
              <p className="text-muted-foreground mb-4">
                Search and filter through all books in the library.
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/books">Browse Books</Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Add New Book</h3>
              <p className="text-muted-foreground mb-4">
                Add a new book to the library collection.
              </p>
              <Button asChild className="w-full">
                <Link to="/add-book">Add Book</Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Manage Library</h3>
              <p className="text-muted-foreground mb-4">
                Manage books, borrowers, and library settings.
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/manage">Manage</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
