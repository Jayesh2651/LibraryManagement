
import { useState } from 'react';
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { User } from '@/types';

interface StudentIdInputProps {
  bookId: string;
  onBorrow: (userId: string) => void;
  onCancel: () => void;
}

const StudentIdInput = ({ bookId, onBorrow, onCancel }: StudentIdInputProps) => {
  const [studentId, setStudentId] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const { users } = useLibrary();

  const handleSearch = () => {
    if (!studentId.trim()) {
      toast.error('Please enter a student ID');
      return;
    }

    const foundUser = users.find(u => u.studentId === studentId);
    if (foundUser) {
      setUser(foundUser);
    } else {
      toast.error('Student ID not found');
      setUser(null);
    }
  };

  const handleBorrow = () => {
    if (!user) return;
    
    // Check if the user has reached their borrowing limit
    if (user.borrowLimit !== undefined && user.borrowedBooks.length >= user.borrowLimit) {
      toast.error(`${user.name} has reached their borrowing limit (${user.borrowLimit} books)`);
      return;
    }
    
    onBorrow(user.id);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input 
          placeholder="Enter Student/Faculty ID" 
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="flex-1"
        />
        <Button onClick={handleSearch}>Search</Button>
      </div>
      
      {user && (
        <div className="bg-muted p-4 rounded-md">
          <h3 className="font-medium">{user.name}</h3>
          <p className="text-sm text-muted-foreground">ID: {user.studentId}</p>
          <p className="text-sm text-muted-foreground">{user.department || user.role.charAt(0).toUpperCase() + user.role.slice(1)}</p>
          <div className="text-sm mt-1">
            <span className="text-muted-foreground">Books borrowed: </span>
            <span>{user.borrowedBooks.length}</span>
            {user.borrowLimit && (
              <span className="text-muted-foreground"> / {user.borrowLimit}</span>
            )}
          </div>
          
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handleBorrow}>
              Confirm Borrow
            </Button>
          </div>
        </div>
      )}
      
      {!user && studentId && (
        <p className="text-sm text-muted-foreground">
          No user found with this ID. Please try again.
        </p>
      )}
    </div>
  );
};

export default StudentIdInput;
