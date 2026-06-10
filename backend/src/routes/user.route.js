import {Router} from 'express'; //a tool that helps us get  roots in express
import {registerUser,loginUser,logoutUser} from '../controllers/user.controller.js'; //import the controller functions for user registration and login
const router = Router(); //create a new router instance


router.route("/register").post(registerUser); 
router.route("/login").post(loginUser);
router.route("/logout").post(logoutUser);
        
export default router; //export the router to be used in other parts of the application

