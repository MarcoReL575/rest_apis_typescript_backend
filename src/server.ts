import express from 'express'
import router from './router'
import colors from 'colors'
import cors, { CorsOptions } from 'cors';
import morgan from 'morgan'
import  swaggerUi  from 'swagger-ui-express';
import swaggerSpec from './config/swagger';
import sequelize from './config/db';

//Conectar a base de datos
async function conectDB() {
   try {
        await sequelize.authenticate();
        sequelize.sync()
        //console.log(colors.bgGreen.white('Connection has been established successfully.'));
    } catch (error) {
        //console.log(colors.bgRed.white('Hubo un error al conectar a la DB'))
    }
}
conectDB()

//Instancia de express
const server = express()

//Permitir conexiones
const corsOptions: CorsOptions = {
    origin: function(origin, callback) {
        if(origin === process.env.FRONTEND_URL) {
            console.log(origin)
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
}

server.use(cors(corsOptions))

//Leer datos de formularios
server.use(express.json())
server.use(morgan('dev'))

server.use('/api/products', router)

//Docs
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

export default server