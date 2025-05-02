
import { Link } from 'react-router-dom';
import { Book } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface BookCardProps {
  book: Book;
}

const BookCard = ({ book }: BookCardProps) => {
  return (
    <Link to={`/books/${book.id}`}>
      <Card className="overflow-hidden h-full book-card">
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={book.coverImage}
            alt={`${book.title} cover`}
            className="object-cover w-full h-full"
          />
          <div className="absolute top-2 right-2">
            <Badge variant={book.available ? "secondary" : "outline"} className={book.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {book.available ? "Available" : "Checked Out"}
            </Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-serif font-bold text-lg truncate">{book.title}</h3>
          <p className="text-sm text-muted-foreground truncate">{book.author}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default BookCard;
