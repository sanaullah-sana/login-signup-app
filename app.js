import express from 'express';
import { dbConnect } from './db.js';
import productRouter from './routes/Prod.js'
import userRouter from './routes/user.js';
import cors from 'cors';
import env from "dotenv"

const app = express();
env.config()
const PORT = process.env.PORT;
dbConnect();



app.use(cors())

app.use(express.json())
app.use('/api/product', productRouter)
app.use('/api/user', userRouter);

app.listen(PORT, (err) => {
    if (err) {
        console.log('Server Error', err)
    }else{
        console.log(`Server is Running on localhost:${PORT}`);
    }
})