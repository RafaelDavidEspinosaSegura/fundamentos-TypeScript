interface Book {
  title: string;
  author: string;
  year: number;
  available: boolean;
}
class Library {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  findBook(title: string): Book | undefined {
    return this.books.find(b => b.title === title);
  }

  borrowBook(title: string): boolean {
    const book = this.findBook(title);
    if (book && book.available) {
      book.available = false;
      return true;
    }
    return false;
  }

  returnBook(title: string): boolean {
    const book = this.findBook(title);
    if (book && !book.available) {
      book.available = true;
      return true;
    }
    return false;
  }
}
const myLibrary = new Library();
const book1: Book = { title: "Clean Code", author: "Robert C. Martin", year: 2008, available: true };
const book2: Book = { title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999, available: true };
const book3: Book = { title: "Refactoring", author: "Martin Fowler", year: 1999, available: true };
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
console.log("Buscando libro:", myLibrary.findBook("Clean Code"));
console.log("Prestando libro:", myLibrary.borrowBook("Clean Code"));
console.log("Prestando otra vez:", myLibrary.borrowBook("Clean Code"));
console.log("Devolviendo libro:", myLibrary.returnBook("Clean Code"));
