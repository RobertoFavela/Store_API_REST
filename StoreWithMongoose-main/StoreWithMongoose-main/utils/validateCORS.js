import cors from 'cors';

//obtener las url's permitidas desde el archivo env
const allowesOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGINS.split('.') : [];

//configurar nuestro middleware de manejo de CORS
const corsOptions = {
    origin: (origin, callback) => {
        if(!origin || allowesOrigins.includes(origin)){
            callback(null, true)
        } else {
            callback(new Error('Cors not included'))
        }

    },
    credentials: true,
    optionesSuccessStatus: 200
}

export default cors(corsOptions);