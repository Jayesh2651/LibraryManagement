
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLibrary } from '@/contexts/LibraryContext';
import { Book, Library, Search, Menu, X } from 'lucide-react';

const Navigation = () => {
  const { searchQuery, setSearchQuery } = useLibrary();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-library-paper shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Book className="h-8 w-8 text-library-amber" />
            <h1 className="text-2xl font-bold text-library-brown">LibraryManager</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-library-brown hover:text-library-amber transition-colors">
              Home
            </Link>
            <Link to="/books" className="text-library-brown hover:text-library-amber transition-colors">
              Books
            </Link>
            <Link to="/manage" className="text-library-brown hover:text-library-amber transition-colors">
              Manage
            </Link>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white/80"
              />
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 rounded-md bg-white p-4 shadow-lg animate-fade-in">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="flex items-center space-x-2 text-library-brown hover:text-library-amber transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Library className="h-5 w-5" />
                <span>Home</span>
              </Link>
              <Link 
                to="/books" 
                className="flex items-center space-x-2 text-library-brown hover:text-library-amber transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Book className="h-5 w-5" />
                <span>Books</span>
              </Link>
              <Link 
                to="/manage" 
                className="flex items-center space-x-2 text-library-brown hover:text-library-amber transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Library className="h-5 w-5" />
                <span>Manage</span>
              </Link>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-white/80"
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;
