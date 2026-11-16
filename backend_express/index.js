const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/usuarios', async (_req, res) => {
  try {
    const usuarios = await prisma.usuarios.findMany({
      orderBy: { id: 'desc' },
    });
    res.json(usuarios);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error al obtener los usuarios' });
  }
});

app.post('/api/usuarios', async (req, res) => {
  try {
    const { nombres, apellidos, dni, correo } = req.body;

    if (!nombres || !apellidos || dni === undefined || dni === null || dni === '' || !correo) {
      return res.status(400).json({
        error: 'Los campos nombres, apellidos, dni y correo son obligatorios',
      });
    }

    const dniNumero = Number(dni);
    if (!Number.isInteger(dniNumero)) {
      return res.status(400).json({ error: 'El DNI debe ser un número entero' });
    }

    const usuario = await prisma.usuarios.create({
      data: {
        nombres: String(nombres).trim(),
        apellidos: String(apellidos).trim(),
        dni: dniNumero,
        correo: String(correo).trim(),
      },
    });

    res.status(201).json(usuario);
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ error: 'Error al crear el usuario' });
  }
});

app.put('/api/usuarios/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nombres, apellidos, dni, correo } = req.body;
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'El id no es válido' });
    }
    if (!nombres || !apellidos || dni === undefined || dni === null || dni === '' || !correo) {
      return res.status(400).json({
        error: 'Los campos nombres, apellidos, dni y correo son obligatorios',
      });
    }
    const dniNumero = Number(dni);
    if (!Number.isInteger(dniNumero)) {
      return res.status(400).json({ error: 'El DNI debe ser un número entero' });
    }
    const usuario = await prisma.usuarios.update({
      where: { id },
      data: {
        nombres: String(nombres).trim(),
        apellidos: String(apellidos).trim(),
        dni: dniNumero,
        correo: String(correo).trim(),
      },
    });
    res.json(usuario);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ error: 'Error al actualizar el usuario' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
