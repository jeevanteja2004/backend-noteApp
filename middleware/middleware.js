import jwt from "jsonwebtoken";
import User from "../models/User.js";
const middleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ success:false, message:"Unauthorized" });

    const decoded = jwt.verify(token, "secretkey");
    const user = await User.findById(decoded.id);

    if (!user) return res.status(401).json({ success:false, message:"No user found" });

    req.user = { name: user.name, id: user._id };

    next();

  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default middleware;