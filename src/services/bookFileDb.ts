import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1
  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    const parsedData = JSON.parse(data);
    return parsedData as DbShape;
  } catch (error) {
    console.error("Error reading items file", error);
    return { books: [] };
  }
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  try {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing items file:", error);
  }
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook

  const db = readDb();

  const max =
    db.books.length === 0
      ? 0
      : Math.max(...db.books.map(b => b.bookNo));

  const newBook: Book = {
    bookNo: max + 1,
    bookName
  };

  db.books.push(newBook);
  writeDb(db);

  return newBook;
}

export function deleteBook(bookNo: number): void {
  const db = readDb();
  db.books = db.books.filter(b => b.bookNo !== bookNo);
  writeDb(db);
}


