
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LibraryProvider } from "@/contexts/LibraryContext";

import Navigation from "@/components/Navigation";
import HomePage from "@/pages/HomePage";
import BooksPage from "@/pages/BooksPage";
import BookDetails from "@/components/BookDetails";
import AddBookPage from "@/pages/AddBookPage";
import EditBookPage from "@/pages/EditBookPage";
import ManagePage from "@/pages/ManagePage";
import CourseReservesPage from "@/pages/CourseReservesPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LibraryProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-background">
            <Navigation />
            <main className="flex-1 pb-12">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/books" element={<BooksPage />} />
                <Route path="/books/:id" element={<BookDetails />} />
                <Route path="/add-book" element={<AddBookPage />} />
                <Route path="/edit-book/:id" element={<EditBookPage />} />
                <Route path="/manage" element={<ManagePage />} />
                <Route path="/course-reserves" element={<CourseReservesPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <footer className="py-6 border-t">
              <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} College Library Management System
              </div>
            </footer>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </LibraryProvider>
  </QueryClientProvider>
);

export default App;
