# Assignment 15 - UML Class Diagram

## Class Diagram

```mermaid
classDiagram
    class User {
        +id: number
        +name: string
        +email: string
        -password: string
        #phone: string
        #_age: number
        -notebooks: NoteBook[]
        +displayInfo() void
        +addNotebook(notebook) void
        +getNotebooks() NoteBook[]
        #setAge(age) void
        +age: number
    }

    class Admin {
        +manageNotes(notebook, action, note) void
    }

    class Note {
        +id: number
        +title: string
        +content: string
        +author: User
        +preview(maxLength) string
    }

    class NoteBook {
        +id: number
        +name: string
        -notes: Note[]
        +addNote(note) void
        +removeNote(noteId) boolean
        +getNotes() Note[]
    }

    class Storage~T~ {
        -items: T[]
        +addItem(item) void
        +removeItem(item) boolean
        +getAllItems() T[]
    }

    Admin --|> User : Inheritance
    NoteBook *-- Note : Composition
    User o-- NoteBook : Aggregation
    Note --> User : Association
```

## Identified Relationships

| Relationship | Between | Symbol | Description |
|---|---|---|---|
| Inheritance | Admin → User | `--\|>` | Admin extends User |
| Composition | NoteBook → Note | `*--` | Notes are part of the NoteBook |
| Aggregation | User → NoteBook | `o--` | User owns multiple NoteBooks |
| Association | Note → User | `-->` | Each Note has an author (User) |
