import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

// Generate Unique Referral Code
const generateReferralCode = async () => {

  let code = "";

  let exists = true;

  while (exists) {

    code =
      "ARD" +
      Math.floor(100000 + Math.random() * 900000);

    exists = await User.findOne({
      referralCode: code,
    });

  }

  return code;

};

// ===============================
// REGISTER
// ===============================

export const registerUser = async (req, res) => {

  try {

    const {
      fullName,
      mobile,
      password,
      referralCode,
    } = req.body;

    if (
      !fullName ||
      !mobile ||
      !password
    ) {

      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });

    }

    if (mobile.length !== 10) {

      return res.status(400).json({
        success: false,
        message: "Invalid Mobile Number",
      });

    }

    const existingUser = await User.findOne({
      mobile,
    });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "Mobile Number Already Registered",
      });

    }

    let referredBy = null;

    if (referralCode) {

      const refUser = await User.findOne({
        referralCode,
      });

      if (!refUser) {

        return res.status(400).json({
          success: false,
          message: "Invalid Referral Code",
        });

      }

      referredBy = refUser._id;

    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const myReferral =
      await generateReferralCode();

    const user = await User.create({

      fullName,

      mobile,

      password: hashedPassword,

      referralCode: myReferral,

      referredBy,

    });

    await Notification.create({
      user: user._id,
      type: "account",
      title: "Welcome to Virtual Prediction Arena",
      message: "Your account is ready. Add bank or UPI details before placing a withdrawal request.",
    });

    const userData = user.toObject();

    delete userData.password;

    return res.status(201).json({

      success: true,

      message: "Registration Successful",

      user: userData,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ===============================
// LOGIN
// ===============================

export const loginUser = async (req, res) => {

  try {

    const {
      mobile,
      password,
    } = req.body;

    if (
      !mobile ||
      !password
    ) {

      return res.status(400).json({

        success: false,

        message: "All fields are required",

      });

    }

    const user = await User.findOne({
      mobile,
    });

    if (!user) {

      return res.status(400).json({

        success: false,

        message: "Invalid Mobile Number or Password",

      });

    }

    if (user.isBlocked) {

      return res.status(403).json({

        success: false,

        message: "Your Account Is Blocked",

      });

    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({

        success: false,

        message: "Invalid Mobile Number or Password",

      });

    }

    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(

      {

        id: user._id,

        role: user.role,

      },

      process.env.JWT_SECRET,

      {

        expiresIn: "7d",

      }

    );

    const userData = user.toObject();

    delete userData.password;

    res.cookie("token", token, {

      httpOnly: true,

      secure: false,

      sameSite: "lax",

      maxAge:
        7 * 24 * 60 * 60 * 1000,

    });

    return res.status(200).json({

      success: true,

      message: "Login Successful",

      token,

      user: userData,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};
