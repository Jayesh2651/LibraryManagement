
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLibrary } from '@/contexts/LibraryContext';
import { Book } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { z } from 'zod';
import { toast } from 'sonner';

interface BookFormProps {
  editMode?: boolean;
  bookId?: string;
}

const bookSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  author: z.string().min(1, { message: 'Author is required' }),
  isbn: z.string().min(1, { message: 'ISBN is required' }),
  description: z.string().min(1, { message: 'Description is required' }),
  publishedDate: z.string().min(1, { message: 'Published date is required' }),
  publisher: z.string().min(1, { message: 'Publisher is required' }),
  pageCount: z.number().min(1, { message: 'Page count must be at least 1' }),
  language: z.string().min(1, { message: 'Language is required' }),
  location: z.string().min(1, { message: 'Location is required' }),
});

const initialBookState: Omit<Book, 'id'> = {
  title: '',
  author: '',
  coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=687&auto=format&fit=crop',
  description: '',
  isbn: '',
  publishedDate: new Date().toISOString().split('T')[0],
  publisher: '',
  pageCount: 0,
  categories: [],
  language: 'English',
  available: true,
  location: '',
};

const BookForm = ({ editMode = false, bookId }: BookFormProps) => {
  const navigate = useNavigate();
  const { getBookById, addBook, updateBook, categories } = useLibrary();
  
  const [formData, setFormData] = useState<Omit<Book, 'id'>>(initialBookState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editMode && bookId) {
      const book = getBookById(bookId);
      if (book) {
        setFormData({ ...book });
      } else {
        navigate('/books');
      }
    }
  }, [editMode, bookId, getBookById, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'number' ? Number(value) : value,
    });
    // Clear error for field being edited
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        categories: [...formData.categories, categoryId],
      });
    } else {
      setFormData({
        ...formData,
        categories: formData.categories.filter(id => id !== categoryId),
      });
    }
  };

  const validateForm = () => {
    const result = bookSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((error) => {
        newErrors[error.path[0].toString()] = error.message;
      });
      setErrors(newErrors);
      return false;
    }
    
    if (formData.categories.length === 0) {
      setErrors({ ...errors, categories: 'At least one category must be selected' });
      return false;
    }
    
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please correct the errors in the form');
      return;
    }

    try {
      if (editMode && bookId) {
        updateBook({ ...formData, id: bookId });
      } else {
        addBook(formData);
      }
      navigate('/books');
    } catch (error) {
      toast.error('An error occurred. Please try again.');
      console.error('Error saving book:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? 'border-red-500' : ''}
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="author">Author</Label>
          <Input
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className={errors.author ? 'border-red-500' : ''}
          />
          {errors.author && <p className="text-red-500 text-sm">{errors.author}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="isbn">ISBN</Label>
          <Input
            id="isbn"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            className={errors.isbn ? 'border-red-500' : ''}
          />
          {errors.isbn && <p className="text-red-500 text-sm">{errors.isbn}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="publishedDate">Publication Date</Label>
          <Input
            id="publishedDate"
            name="publishedDate"
            type="date"
            value={formData.publishedDate}
            onChange={handleChange}
            className={errors.publishedDate ? 'border-red-500' : ''}
          />
          {errors.publishedDate && (
            <p className="text-red-500 text-sm">{errors.publishedDate}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="publisher">Publisher</Label>
          <Input
            id="publisher"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            className={errors.publisher ? 'border-red-500' : ''}
          />
          {errors.publisher && <p className="text-red-500 text-sm">{errors.publisher}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pageCount">Page Count</Label>
          <Input
            id="pageCount"
            name="pageCount"
            type="number"
            value={formData.pageCount}
            onChange={handleChange}
            className={errors.pageCount ? 'border-red-500' : ''}
          />
          {errors.pageCount && <p className="text-red-500 text-sm">{errors.pageCount}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="language">Language</Label>
          <Input
            id="language"
            name="language"
            value={formData.language}
            onChange={handleChange}
            className={errors.language ? 'border-red-500' : ''}
          />
          {errors.language && <p className="text-red-500 text-sm">{errors.language}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Shelf Location</Label>
          <Input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={errors.location ? 'border-red-500' : ''}
          />
          {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="coverImage">Cover Image URL</Label>
          <Input
            id="coverImage"
            name="coverImage"
            value={formData.coverImage}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={errors.description ? 'border-red-500' : ''}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description}</p>
          )}
        </div>

        <div className="space-y-3 md:col-span-2">
          <Label>Categories</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {categories.map((category) => (
              <div className="flex items-center space-x-2" key={category.id}>
                <Checkbox
                  id={`category-${category.id}`}
                  checked={formData.categories.includes(category.id)}
                  onCheckedChange={(checked) => 
                    handleCategoryChange(category.id, checked === true)
                  }
                />
                <label
                  htmlFor={`category-${category.id}`}
                  className="text-sm font-medium leading-none"
                >
                  {category.name}
                </label>
              </div>
            ))}
          </div>
          {errors.categories && (
            <p className="text-red-500 text-sm">{errors.categories}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button type="submit">{editMode ? 'Update Book' : 'Add Book'}</Button>
      </div>
    </form>
  );
};

export default BookForm;
