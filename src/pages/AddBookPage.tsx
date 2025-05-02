
import BookForm from '@/components/BookForm';

const AddBookPage = () => {
  return (
    <div className="container mx-auto p-4 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">Add New Book</h1>
      <BookForm />
    </div>
  );
};

export default AddBookPage;
