import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

const API = "https://library-management-1-ehim.onrender.com/books/";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchBooks = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editingId) {
      await axios.put(`${API}${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ title: "", author: "", description: "" });
    fetchBooks();
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditingId(book.id);
  };

  const deleteBook = async (id) => {
    await axios.delete(`${API}${id}`);
    fetchBooks();
  };

  return (
    <div className="app">
      <h1>Library Manager System</h1>

      <div className="form">
        <input name="title" placeholder="Book Title" value={form.title} onChange={handleChange} />
        <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />

        <button onClick={handleSubmit}>
          {editingId ? "Update Book ✏️" : "Add Book ➕"}
        </button>
      </div>

      <div className="grid">
        {books.map((book) => (
          <div className="card" key={book.id}>
            <h2>{book.title}</h2>
            <p><b>{book.author}</b></p>
            <p>{book.description}</p>

            <div className="actions">
              <button className="edit" onClick={() => handleEdit(book)}>Edit</button>
              <button className="delete" onClick={() => deleteBook(book.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;