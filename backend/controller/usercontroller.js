
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const crypto = require("crypto");

const s3 = require("../config/s3");


const registerUser = async (req, res ,next) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"   
            });
        }

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedpassword,
            age,
            role:"user"
        });

        const data = await user.save();

        const tokenvar = jwt.sign(
            { id: data._id, role: data.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        );

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            token: tokenvar,
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age
            }
        });

    } catch (error) {
        next(error)
    }
};


const loginUser = async (req, res,next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
      }

        const ismatch = await bcrypt.compare(password, user.password);

        if (!ismatch) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
}

        const tokenvar = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: tokenvar,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            }
        });

    } catch (error) {
       next(error)
    }
};



const getUsers = async (req, res,next) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: users
        });

    } catch (error) {
        next(error)
        
    }
};
const createAgent = async (req, res, next) => {
    try {
        const { name, email, password, age } = req.body;

        
        if (!name || !email || !password || !age) {
            const error = new Error("All fields are required");
            error.statusCode = 400;
            throw error;
        }

        
        const existinguser = await User.findOne({ email });

        if (existinguser) {
            const error = new Error("Agent already exists");
            error.statusCode = 409;
            throw error;
        }

       
        const hashedpassword = await bcrypt.hash(password, 10);

        
        const agent = new User({
            name,
            email,
            password: hashedpassword,
            age,
            role: "agent"
        });

        const data = await agent.save();

       
        return res.status(201).json({
            success: true,
            message: "Agent created successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age,
                role: data.role
            }
        });

    } catch (error) {
        next(error);
    }
};

const updateuserprofile = async (req, res, next) => {
    try {
       
        const { name, email, age } = req.body;

        
        const update = {};

        
        if (name !== undefined) {
            update.name = name;
        }

        if (email !== undefined) {
            update.email = email;
        }

        if (age !== undefined) {
            update.age = age;
        }

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields or no new data"
            });
        }

      
        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updateduser
        });

    } catch (error) {
        next(error);
    }
};
const uploadProfilePhoto = async (req, res,next) => {
  try {
    
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

  
    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedUser) {
        return res.status(404).json({
        success: false,
        message: "User not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};
const getProfilePhoto = async (req, res,next) => {
  try {
   
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

   
    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

   
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};


module.exports = {registerUser,loginUser,getUsers,createAgent,updateuserprofile,
    uploadProfilePhoto,getProfilePhoto};







