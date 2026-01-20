import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const PRIVATE_KEY = "CoderKeySecret"; 


export const createHash = (password) => {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};


export const isValidPassword = (user, password) => {
    return bcrypt.compareSync(password, user.password);
};


export const generateToken = (user) => {
    return jwt.sign({ id: user._id, email: user.email, role: user.role }, PRIVATE_KEY, { expiresIn: '24h' });
};


export { PRIVATE_KEY };