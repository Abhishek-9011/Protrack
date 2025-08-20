import jwt from "jsonwebtoken";

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers["authorization"];
    if (!token) {
      return res.json({
        success: "False",
        message: "User not authenticated",
      });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decodedToken.id;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);
    res.status(401).json({ error: "Invalid or expired token." });
  }
};

export const adminAuthorize = async (req, res, next) => {
  try {
    const token = req.headers["authorization"];
    if (!token) {
      return res.json({
        success: "False",
        message: "User not authenticated",
      });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decodedToken.id;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);
    res.status(401).json({ error: "Invalid or expired token." });
  }
};
// export const managerAuthorize = async (req, res, next) => {
//   try {
    
//   } catch (error) {
//     console.error("Auth Middleware Error:", error);
//     res.status(401).json({ error: "Invalid or expired token." });
//   }
// };
// export const employeeAuthorize = async (req, res, next) => {
//   try {
//     const token = req.headers["authorization"];
//     if (!token) {
//       return res.json({
//         success: "False",
//         message: "User not authenticated",
//       });
//     }
//     const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
//     req.id = decodedToken.id;
//     next();
//   } catch (error) {
//     console.error("Auth Middleware Error:", error);
//     res.status(401).json({ error: "Invalid or expired token." });
//   }
// };
