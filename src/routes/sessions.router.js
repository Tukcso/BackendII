
import { Router } from 'express';
import userModel from '../models/userModel.js';
import { createHash, isValidPassword, generateToken } from '../utils.js';
import passport from 'passport';

const router = Router();

// REGISTER
router.post('/register', async (req, res) => {
    const { first_name, last_name, email, age, password } = req.body;
    try {
        const exists = await userModel.findOne({ email });
        if (exists) return res.status(400).send({ status: "error", error: "El usuario ya existe" });
        
        const newUser = {
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
            role: 'user'
        };
        
        const result = await userModel.create(newUser);
        const token = generateToken(result);

        res.cookie('jwtCookie', token, { maxAge: 900000, httpOnly: true })
           .send({ status: "success", payload: result });

    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (!user) return res.status(400).send({ status: "error", error: "Credenciales inválidas" });

        if (!isValidPassword(user, password)) return res.status(403).send({ status: "error", error: "Contraseña incorrecta" });

        const token = generateToken(user);
        
        res.cookie('jwtCookie', token, { maxAge: 900000, httpOnly: true })
           .send({ status: "success", message: "Logueado correctamente" });

    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
});

router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
    res.send({ status: "success", payload: req.user });
});

export default router;