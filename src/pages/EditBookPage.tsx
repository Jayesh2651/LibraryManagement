
import { useParams } from 'react-router-dom';
import BookForm from '@/components/BookForm';

const EditBookPage = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <div className="container mx-auto p-4 animate-fade-in">
      <h1 className="text-3xl font-bold mb-6">Edit Book</h1>
      <BookForm editMode bookId={id} />
    </div>
  );
};

export default EditBookPage;
