import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import passport from 'passport'; 

// Importamos tus rutas y configuraciones
import usersRouter from './routes/userRouter.js'; 
import sessionsRouter from './routes/sessions.router.js'; 
import initializePassport from './config/passport.config.js'; 

const app = express();
const PORT = 8080;
const uri = "mongodb+srv://arimar2004am_db_user:Prueba123@prueba.3b8w2z6.mongodb.net/coderhouse?appName=Prueba";
// Middleware base
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); 

// Configuración de Passport
initializePassport(); 
app.use(passport.initialize()); 

// Conexión a DB (Asegúrate de poner tu string de conexión real aquí)
mongoose.connect(uri)
    .then(() => console.log("Conectado a Atlas (Nube)"))
    .catch(e => console.error("Error de conexión:", e));

// Rutas
app.use('/api/users', usersRouter);
app.use('/api/sessions', sessionsRouter); 

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});