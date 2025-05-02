
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BookCard from '@/components/BookCard';
import BookFilters from '@/components/BookFilters';
import { PlusCircle, BookOpen, Grid, List } from 'lucide-react';

const BooksPage = () => {
  const { filteredBooks } = useLibrary();
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  return (
    <div className="container mx-auto p-4 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Books Collection</h1>
          <p className="text-muted-foreground">Browse through all books in the library.</p>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
          <Button asChild>
            <Link to="/add-book">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Book
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <Card className="p-6 h-fit lg:w-64 sticky top-4">
          <BookFilters />
        </Card>

        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p>
              Showing <span className="font-medium">{filteredBooks.length}</span> books
            </p>
            <div className="flex space-x-1 border rounded-md">
              <Button
                variant={viewType === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-8 w-8 rounded-r-none"
                onClick={() => setViewType('grid')}
              >
                <Grid className="h-4 w-4" />
                <span className="sr-only">Grid view</span>
              </Button>
              <Button
                variant={viewType === 'list' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-8 w-8 rounded-l-none"
                onClick={() => setViewType('list')}
              >
                <List className="h-4 w-4" />
                <span className="sr-only">List view</span>
              </Button>
            </div>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No books found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search query.
              </p>
              <Button asChild>
                <Link to="/add-book">Add New Book</Link>
              </Button>
            </div>
          ) : viewType === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBooks.map((book) => (
                <Link to={`/books/${book.id}`} key={book.id}>
                  <Card className="overflow-hidden flex hover:shadow-md transition-shadow">
                    <div className="w-24 h-36 flex-shrink-0">
                      <img
                        src={book.coverImage}
                        alt={`${book.title} cover`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex flex-col">
                      <h3 className="font-serif font-bold">{book.title}</h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <div className="mt-1 text-xs">
                        <span
                          className={`inline-block px-2 py-1 rounded-full ${
                            book.available
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {book.available ? 'Available' : 'Checked Out'}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                        {book.description}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BooksPage;
