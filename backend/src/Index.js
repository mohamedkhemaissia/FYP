import dotenv from 'dotenv'; //extract environment variables from .env file
import connectDB from './config/database.js'; //import the function to connect to the database
import app from './app.js'; //import the express application

dotenv.config({
    path: './.env' 
});

const startServer = async () => {
    try {
        await connectDB();

        app.on("error",(error) => {
            console.log("error:", error);
            throw error;
    }); 
    app.listen(process.env.PORT || 8000 ,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    });
} catch (error) {
        console.log(`Failed to connect to the database: ${error.message}`);
    }
}
startServer();