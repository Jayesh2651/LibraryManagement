
import { useLibrary } from '@/contexts/LibraryContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

const BookFilters = () => {
  const { categories, filter, setFilter, selectedCategories, setSelectedCategories, sort, setSort } = useLibrary();

  const handleCategoryChange = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  const clearFilters = () => {
    setFilter('all');
    setSort('title');
    setSelectedCategories([]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-3">Availability</h3>
        <RadioGroup value={filter} onValueChange={(value: any) => setFilter(value)}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all">All Books</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="available" id="available" />
            <Label htmlFor="available">Available Only</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="borrowed" id="borrowed" />
            <Label htmlFor="borrowed">Checked Out</Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-3">Sort By</h3>
        <RadioGroup value={sort} onValueChange={(value: any) => setSort(value)}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="title" id="sort-title" />
            <Label htmlFor="sort-title">Title</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="author" id="sort-author" />
            <Label htmlFor="sort-author">Author</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="publishedDate" id="sort-date" />
            <Label htmlFor="sort-date">Most Recent</Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-3">Categories</h3>
        <ScrollArea className="h-[200px]">
          <div className="space-y-1">
            {categories.map((category) => (
              <div className="flex items-center space-x-2" key={category.id}>
                <Checkbox 
                  id={`category-${category.id}`}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={() => handleCategoryChange(category.id)}
                />
                <label 
                  htmlFor={`category-${category.id}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {category.name}
                </label>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <Button onClick={clearFilters} variant="outline" className="w-full">
        Clear Filters
      </Button>
    </div>
  );
};

export default BookFilters;
