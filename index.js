const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Datos de prueba en memoria (luego se puede conectar a MySQL o PostgreSQL)
let libros = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", categoria: "Novela", disponible: true },
  { id: 2, titulo: "El principito", autor: "Antoine de Saint-Exupéry", categoria: "Fábula", disponible: true }
];

let prestamos = [
  { id: 1, libroId: 1, usuario: "Fioralba Gabriel", fechaPrestamo: "2026-12-17", estado: "Activo" }
];

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: "API REST de Biblioteca funcionando en Vercel" });
});

// ================= LIBROS =================
app.get('/api/libros', (req, res) => {
  res.json(libros);
});

app.post('/api/libros', (req, res) => {
  const { titulo, autor, categoria } = req.body;
  if (!titulo || !autor) {
    return res.status(400).json({ error: "Título y autor son obligatorios" });
  }
  const nuevoLibro = {
    id: libros.length + 1,
    titulo,
    autor,
    categoria: categoria || "General",
    disponible: true
  };
  libros.push(nuevoLibro);
  res.status(201).json(nuevoLibro);
});

app.delete('/api/libros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  libros = libros.filter(l => l.id !== id);
  res.json({ mensaje: "Libro eliminado", id });
});

// ================= PRÉSTAMOS =================
app.get('/api/prestamos', (req, res) => {
  res.json(prestamos);
});

app.post('/api/prestamos', (req, res) => {
  const { libroId, usuario, fechaPrestamo } = req.body;
  const nuevoPrestamo = {
    id: prestamos.length + 1,
    libroId,
    usuario,
    fechaPrestamo,
    estado: "Activo"
  };
  prestamos.push(nuevoPrestamo);
  res.status(201).json(nuevoPrestamo);
});

// Exportar para Vercel
module.exports = app;

// Para probar en local
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
}