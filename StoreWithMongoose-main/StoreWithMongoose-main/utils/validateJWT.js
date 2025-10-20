import jwt from 'jsonwebtoken';
import { AppError } from './appError.js';

const validateJWT = (req, res, next) => {
    //obtener el token desde la peticion (se envia en los headers)
    const token = req.header('Authorization');

    if(!token){
        next(new AppError('No se proporciono un token de autenticacion', 401));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();

    } catch (error) {
        next(new AppError('Token no valido', 500));
    }
}

export default validateJWT;