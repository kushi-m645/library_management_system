// Hash Table implementation using Separate Chaining.
export class HashTable {
  constructor(size = 17) {
    this.buckets = Array.from({ length: size }, () => []);
    this.size = size;
    this.count = 0;
  }

  // Polynomial string hash function for ISBN keys.
  hash(key) {
    let hashValue = 0;
    for (let i = 0; i < key.length; i++) {
      hashValue = (hashValue * 31 + key.charCodeAt(i)) % this.size;
    }
    return hashValue;
  }

  insert(book) {
    const index = this.hash(book.isbn);
    const bucket = this.buckets[index];
    const existingIndex = bucket.findIndex(item => item.isbn === book.isbn);

    if (existingIndex !== -1) {
      bucket[existingIndex] = book;
      return { updated: true, index };
    }

    bucket.push(book);
    this.count++;
    return { updated: false, index };
  }

  search(isbn) {
    const index = this.hash(isbn);
    const book = this.buckets[index].find(item => item.isbn === isbn) || null;
    return { book, index };
  }

  delete(isbn) {
    const index = this.hash(isbn);
    const bucket = this.buckets[index];
    const position = bucket.findIndex(item => item.isbn === isbn);

    if (position === -1) return { deleted: false, index };

    bucket.splice(position, 1);
    this.count--;
    return { deleted: true, index };
  }

  getAllBooks() {
    return this.buckets.flat();
  }
}
