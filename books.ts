interface Book {
  id: number;
  title: string;
  author: string;
  isAvailable: boolean;
}

const books: Book[] = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isAvailable: true,
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isAvailable: true,
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    isAvailable: false,
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isAvailable: true,
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isAvailable: false,
  },
  {
    id: 6,
    title: "Lord of the Flies",
    author: "William Golding",
    isAvailable: true,
  },
  {
    id: 7,
    title: "Animal Farm",
    author: "George Orwell",
    isAvailable: true,
  },
  {
    id: 8,
    title: "Brave New World",
    author: "Aldous Huxley",
    isAvailable: false,
  },
  {
    id: 9,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    isAvailable: true,
  },
  {
    id: 10,
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    isAvailable: true,
  },
];

export { Book, books };
