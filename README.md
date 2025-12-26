# Digital Library API - Task Repository

<aside>
🎯

**Goal:** Build a simple **Digital Library API** using **Express + TypeScript**.

- Manage a list of books stored in `books.ts`
- Implement CRUD routes
</aside>

### ✅ What you are given

- `books.ts` contains an in-memory array of books.

```tsx
{
	id: number;
	title: string;
	author: string;
	isAvailable: boolean;
}
```

---

### 🧰 Project setup

1. **Fork & clone** your task repository.
2. **Initialize**
    
    ```bash
    npm init -y
    ```
    
3. **Install dependencies**
    
    ```bash
    npm install express
    npm install --save-dev typescript ts-node @types/node @types/express nodemon
    ```
    
4. **Init TypeScript**
    
    ```bash
    npx tsc --init
    ```
    
5. **Add scripts** to `package.json`
    
    ```json
    {
    	"scripts": {
    		"dev": "nodemon src/app.ts"
    	}
    }
    ```
    

<aside>
⚠️

Make sure your Express app uses `express.json()` so `req.body` works.

</aside>

---

### 📌 Tasks

### Task 1: List all books

(GET `/books`)

- Responds to **GET** requests.
- Returns the entire `books` array.
- Sends **200 OK**.
- Hint:
    
    ```tsx
    res.status(200).json(books);
    ```
    

### Task 2: Add a new book

(POST `/books`)

- Responds to **POST** requests.
- Read `title` and `author` from `req.body`.
- Set `isAvailable` to `true` by default.
- Generate a unique `id`.
    - Use [`Date.now](http://Date.now)()` or `books.length + 1`.
- Return the created book with **201 Created**.

### Task 3: Remove a book

(DELETE `/books/:bookId`)

- Responds to **DELETE** requests.
- Find the book by `id` from `req.params`.
- If found: remove it and return **204 No Content**.
- If not found: return **404 Not Found**.

### Task 4: Update a book

(PUT `/books/:bookId`)

- Responds to **PUT** requests.
- Allow updates to:
    - `isAvailable` (toggle or set explicitly)
    - `title` (optional)
- Return the updated book with **200 OK**.

---

### 🌟 Bonus challenge: Search & filter

**Search by author** (GET `/books/search/:authorName`)

- Return all books by that author.
- If the user includes `?detailed=true`, add an extra field:
    - `timestamp: [Date.now](http://Date.now)()`

**Example**

- [`http://localhost:3000/books/search/Rowling?detailed=true`](http://localhost:3000/books/search/Rowling?detailed=true)

