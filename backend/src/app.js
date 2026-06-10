import express from 'express';

const app = express(); //create an express application

app.use(express.json()); 

//routes import
import userRouter from './routes/user.route.js';
//import courseRouter from './routes/course.route.js';


//routes declaration
app.use("/api/v1/users", userRouter);
//app.use("api/v1/courses", courseRouter); //for now we will use the same router for auth and users, but in a real application we should separate them

//example route:

export default app;