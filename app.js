import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/calificaciones", (req, res) => {
    res.send("Mostrar las calificaciones de los usuarios");
});

app.get("/faltas", (req, res) => {
    res.send("Aquí se mostrarán las faltas de los usuarios");
});

app.get("/usuarios", (req, res) => {
    res.send("Aquí se mostrarán los usuarios registrados");
});

app.get("/registros", (req, res) => {
    res.send("Aquí se buscará el registro");
});

app.get("/login", (req, res) => {
    res.send("Aquí se realizará el login");
});

app.get("/crear", (req, res) => {
    res.send("Aquí se creará un nuevo registro");
});

app.get("/mostrar", (req, res) => {
    res.send("Aquí se mostrarán todos los registros");
});

app.get("/obtener-datos-id", (req, res) => {
    res.send("Aquí se obtendrán los datos de un registro por ID");
});

app.get("/actualizar", (req, res) => {
    res.send("Aquí se actualizará un registro");
});

app.get("/eliminar", (req, res) => {
    res.send("Aquí se eliminará un registro");
});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en http://localhost:3000");
});