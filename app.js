const express=require('express');
const app=express();
require('dotenv').config();
const mongoose=require('mongoose');
const { router } = require('./router/router');

const port=process.env.PORT||3001;
const mongourl=process.env.MONGO_URL;

app.use(express.json());
app.use(express.urlencoded({extended:false}));

mongoose.connect(mongourl)
.then(()=>console.log('MongoDB is connected'))
.catch((err)=>console.log(err));

app.use('/api/user',router);

app.listen(port,()=>{
  console.log(`server is running at http://localhost:${port}`);
});