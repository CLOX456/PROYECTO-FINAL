import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();

app.get("/peliculas", (req, res) => {
    res.send("peliculas")
})

app.get("/dulceria", (req,res ) => {
    res.send("aqui se mostraran los productos de la dulceria")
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


