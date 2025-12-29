const User = require("../models/auth.models");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const signup = async (req, res) => {
  try {
    const { email, phoneNumber, password, fullName } = req.body;
    if (!email || !password || !phoneNumber || !fullName) {
      return res
        .status(400)
        .json({ message: "All required fields are required" });
    }

    const userExist = await User.findOne({ $or: [{ email }, { phoneNumber }] });

    if (userExist) {
      return res.status(409).json({ message: "User already exist!" });
    }
    const user = await User.create({ email, phoneNumber, password, fullName });

    res.status(201).json({
      message: "User created successfully",
      token: generateAccessToken(user._id),
    });
  } catch (error) {
    console.error("Signup error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email or phone number already exists",
      });
    }

    res.status(500).json({ message: "Sign up failed!" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & field required" });

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const match = await user.comparePassword(password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      message: "User login successfully",
      token: accessToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed!", error });
  }
};

const refresh = (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.REFRESH_SECRET, async (err, decoded) => {
    if (err) return res.sendStatus(403);

    const user = await User.findById(decoded.id).select("fullName email");
    const accessToken = generateAccessToken(decoded._id);
    res.json({
      token: accessToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  });
};

const logout = (req, res) => {
  res.clearCookie("refreshToken");
  res.sendStatus(204);
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const resetToken = user.getResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `http://localhost:5173/reset-password?token=${resetToken}`;

  console.log("reset url", resetUrl);

  res.json({ message: "Password reset link sent to mail" });
};
const resetPassword = async (req, res) => {
  const { token, password } = req.body;
  console.log(token, password, "password");
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });
  console.log(user, "user");

  console.log("DB token:", user?.resetPasswordToken);
  console.log("Incoming hashedToken:", hashedToken);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.json({ message: "Password reset successful" });
};
module.exports = {
  login,
  signup,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
};
