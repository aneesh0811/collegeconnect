 const express=require(`express`);
 const dotenv=require(`dotenv`);//more
 const cors=require(`cors`);//more
 const connectDB=require(`./config/db`);//config folder db file

 dotenv.config();//more

 const app=express();

 app.use(express.json());
 app.use(cors());

 connectDB();//more

 app.use(`/api/auth`,require(`./routes/authRoutes`));

 const PORT=process.env.PORT||5000;
 app.listen(PORT, () => console.log(`server is on ${PORT}`));







