import express from 'express';
import dotenv from 'dotenv';
import routers from './routes/routes.js';         
import cors from 'cors';
import dbCon from './utils/db.js';
import errorHandler  from './middleware/errorHandler.js';
import  logger  from './middleware/logger.js';
import  requestTime  from './middleware/requestTime.js';



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use(requestTime);

dbCon();

app.use("/api", routers);
app.use(errorHandler);

app.listen(process.env.PORT,()=>{
    console.log('server is running')
})