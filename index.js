import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json());

const PORT =process.env.PORT || 3000;

const MONGODB_URI=process.env.MONGODB_URI || 'mongodb:// localhost';

mongoose.connect(MONGODB_URI)
.then(()=>{
    console.log('connectedd');
    app.listen(PORT, () => {
    console.log(`server is running on port $ {PORT}`)
});
})
.catch((error) =>{
    console.log('Not connrcted', error);
});
