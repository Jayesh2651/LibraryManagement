import { Link } from 'react-router-dom';
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, BookOpen, Users, Book, Check, X } from 'lucide-react';

const ManagePage = () => {
  const { books, users, borrowBook, returnBook } = useLibrary();
  
  const checkedOutBooks = books.filter(book => !book.available);
  const availableBooks = books.filter(book => book.available);
  
  return (
    <div className="container mx-auto p-4 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Library Management</h1>
          <p className="text-muted-foreground">Manage books, users, and library operations.</p>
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
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <div className="bg-library-amber/10 rounded-full p-3 mb-4">
              <BookOpen className="h-8 w-8 text-library-amber" />
            </div>
            <h3 className="text-2xl font-bold">{books.length}</h3>
            <p className="text-muted-foreground">Total Books</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <div className="bg-green-100 rounded-full p-3 mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold">{availableBooks.length}</h3>
            <p className="text-muted-foreground">Available</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 flex flex-col items-center">
            <div className="bg-red-100 rounded-full p-3 mb-4">
              <X className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold">{checkedOutBooks.length}</h3>
            <p className="text-muted-foreground">Checked Out</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="books" className="space-y-4">
        <TabsList>
          <TabsTrigger value="books">
            <Book className="mr-2 h-4 w-4" />
            Books
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="mr-2 h-4 w-4" />
            Users
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="books" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Books Collection</CardTitle>
              <CardDescription>Manage your book collection.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {books.map((book) => (
                      <TableRow key={book.id}>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-block px-2 py-1 rounded-full text-xs ${
                              book.available
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {book.available ? 'Available' : 'Checked Out'}
                          </span>
                        </TableCell>
                        <TableCell>{book.location}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" asChild>
                              <Link to={`/books/${book.id}`}>View</Link>
                            </Button>
                            <Button size="sm" variant="outline" asChild>
                              <Link to={`/edit-book/${book.id}`}>Edit</Link>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Library Users</CardTitle>
              <CardDescription>Manage library users and borrowing records.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Card ID</TableHead>
                      <TableHead>Books Borrowed</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-block px-2 py-1 rounded-full text-xs ${
                              user.role === 'admin'
                                ? 'bg-purple-100 text-purple-800'
                                : user.role === 'librarian'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          </span>
                        </TableCell>
                        <TableCell>{user.cardId || 'Not assigned'}</TableCell>
                        <TableCell>{user.borrowedBooks.length}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Borrowing Records</CardTitle>
              <CardDescription>View and manage book lending records.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book</TableHead>
                      <TableHead>Borrower</TableHead>
                      <TableHead>ID Card Number</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {checkedOutBooks.length > 0 ? (
                      checkedOutBooks.map((book) => {
                        const borrower = users.find(user => user.id === book.borrowerId);
                        return (
                          <TableRow key={book.id}>
                            <TableCell className="font-medium">{book.title}</TableCell>
                            <TableCell>{borrower?.name || 'Unknown'}</TableCell>
                            <TableCell>{book.borrowerCardId || 'Not recorded'}</TableCell>
                            <TableCell>
                              {book.dueDate ? new Date(book.dueDate).toLocaleDateString() : 'N/A'}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button 
                                size="sm" 
                                onClick={() => returnBook(book.id)}
                              >
                                Return
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                          No books are currently checked out.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ManagePage;
