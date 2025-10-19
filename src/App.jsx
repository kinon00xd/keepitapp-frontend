import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", link: "" });

  // Backend URL — change if you deploy later
  const API = "http://localhost:4000/api";

  // Load all items
  useEffect(() => {
    axios.get(`${API}/items`).then((res) => setItems(res.data));
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit new item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Please enter a title");

    await axios.post(`${API}/submit`, form);
    setForm({ title: "", description: "", link: "" });
    const res = await axios.get(`${API}/items`);
    setItems(res.data);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📱 KeepItApp</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          type="text"
          name="title"
          placeholder="App name"
          value={form.title}
          onChange={handleChange}
        />
        <input
          style={styles.input}
          type="text"
          name="link"
          placeholder="App link (optional)"
          value={form.link}
          onChange={handleChange}
        />
        <textarea
          style={styles.textarea}
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <button style={styles.button} type="submit">
          Add App
        </button>
      </form>

      <div style={styles.list}>
        {items.length === 0 && <p>No items yet — be the first!</p>}
        {items.map((item) => (
          <div key={item.id} style={styles.card}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.link && (
              <a href={item.link} target="_blank" rel="noreferrer">
                🔗 Visit
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 💅 Simple styles
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "20px",
    color: "white",
    background: "#121212",
  },
  title: { fontSize: "2em", marginBottom: "20px" },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #333",
    background: "#1e1e1e",
    color: "white",
  },
  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #333",
    background: "#1e1e1e",
    color: "white",
    resize: "none",
    height: "80px",
  },
  button: {
    background: "#646cff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "300px",
  },
  card: {
    background: "#1f1f1f",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
  },
};

export default App;
