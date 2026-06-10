import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // basic validation
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide name, email and password" });
    }

    // check if user already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    // create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
    });

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const user = await User.findOne({
      email: email.toLowerCase(),
    }).select("+password"); // we need to select the password field explicitly because we set select: false in the user model

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // compare passwords
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const logoutUser = async (req, res) => {
 try {   
 const{email} = req.body;
 const user = await User.findOne({
  email
}); 
if(!user) return res.status(404).json({
  message:"User not found"
});
res.status(200).json({
  message:"User logged out successfully"
})}
catch (error) {
  return res.status(500).json({
    message:"Internal Server Error",
    error:error.message
  })
}
 }


  


export { registerUser, loginUser, logoutUser };