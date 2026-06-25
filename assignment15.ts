class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: string;
  protected _age: number;
  private notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.setAge(age);
  }

  protected setAge(age: number): void {
    if (age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this._age = age;
  }

  public get age(): number {
    return this._age;
  }

  public displayInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }

  public addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  public getNotebooks(): NoteBook[] {
    return this.notebooks;
  }
}

class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  public manageNotes(
    notebook: NoteBook,
    action: "add" | "remove",
    note?: Note
  ): void {
    if (action === "add" && note) {
      notebook.addNote(note);
      console.log(`Admin added note: ${note.title}`);
    } else if (action === "remove" && note) {
      const removed = notebook.removeNote(note.id);
      if (removed) {
        console.log(`Admin removed note ID: ${note.id}`);
      }
    }
  }
}

class Note {
  public id: number;
  public title: string;
  public content: string;
  public author: User;

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
  }

  public preview(maxLength: number = 50): string {
    return this.content.length <= maxLength
      ? this.content
      : this.content.substring(0, maxLength) + "...";
  }
}

class NoteBook {
  public id: number;
  public name: string;
  private notes: Note[] = [];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  public addNote(note: Note): void {
    this.notes.push(note);
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((note) => note.id === noteId);
    if (index === -1) {
      return false;
    }
    this.notes.splice(index, 1);
    return true;
  }

  public getNotes(): Note[] {
    return this.notes;
  }
}

class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(item: T): boolean {
    const index = this.items.indexOf(item);
    if (index === -1) {
      return false;
    }
    this.items.splice(index, 1);
    return true;
  }

  public getAllItems(): T[] {
    return [...this.items];
  }
}

const user = new User(1, "Ahmed", "ahmed@email.com", "pass123", "01012345678", 25);
user.displayInfo();

const notebook = new NoteBook(1, "My Notes");
user.addNotebook(notebook);

const note = new Note(
  1,
  "Hello",
  "This is my first note content for testing preview.",
  user
);
notebook.addNote(note);
console.log("Preview:", note.preview());

const admin = new Admin(
  2,
  "Admin",
  "admin@email.com",
  "admin123",
  "01098765432",
  30
);
admin.manageNotes(
  notebook,
  "add",
  new Note(2, "Admin Note", "Added by admin", admin)
);

const storage = new Storage<Note>();
storage.addItem(note);
console.log("Storage items:", storage.getAllItems().map((item) => item.title));
