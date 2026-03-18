import userSchema from "../model/userSchema.js";
import jwt from "jsonwebtoken";

// export const verifyToken = async (req, res) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith("Bearer")) {
//       return res.status(400).json({
//         success: false,
//         message: "Token expired or invalid",
//       });
//     } else {
//       const token = authHeader.split(" ")[1];
//       jwt.verify(token, process.env.secretKey, async (err, decoded) => {
//         if (err) {
//           console.log("JWT error:", err);
//           if (err.name === "TokenExpiredError") {
//             return res.status(400).json({
//               success: false,
//               message: "Token expired",
//             });
//           }
//           return res.status(400).json({
//             success: false,
//             message: "Token invalid",
//           });
//         } else {
//           console.log("Decoded token:", decoded);
//           const { id } = decoded;
//           console.log(id);
//           const user = await userSchema.findById(id);

//           if (!user) {
//             return res.status(404).json({
//               success: false,
//               message: "User not found",
//             });
//           }

//           user.isVerified = true;
//           user.token = null;
//           await user.save();

//           return res.status(200).json({
//             success: true,
//             message: "User verified successfully",
//             data: user,
//           });
//         }
//       });
//     }
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const verifyToken = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(400).json({
        success: false,
        message: "Token expired or invalid",
      });
    } else {
      const token = authHeader.split(" ")[1];
      jwt.verify(token, process.env.secretKey, async (err, decoded) => {
        if (err) {
          if (err.name === "TokenExpiredError") {
            return res.status(400).json({
              success: false,
              message: "Token expired",
            });
          }
          return res.status(400).json({
            success: false,
            message: "Token invalid",
          });
        } else {
          const { id } = decoded;
          const user = await userSchema.findById(id);

          if (!user) {
            return res.status(404).json({
              success: false,
              message: "User not found",
            });
          }

          user.isVerified = true;
          user.token = null;
          await user.save();

          return res.status(200).json({
            success: true,
            message: "User verified successfully",
            data: user,
          });
        }
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
