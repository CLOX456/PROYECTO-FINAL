import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();

app.get("/calificaciones", (req, res) => {
    res.send("mostar las calificaciones de los usuarios")
})

app.get("/faltas", (req,res ) => {
    res.send("aqui se mostraran las faltas de los usuarios")
})
app.get("/usuarios", (req,res) => {
  res.send("aqui se mostraran los usuarios registrados")
})
app.get("/registros", (req,res) => {
  res.send("aqui se buscara el registro" )
})

app.get("/login", (req,res)=> {
  res.send("aqui se buscara el login")
})

app.listen(3000, () => {
        console.log("escuchando correctamente ")

})


