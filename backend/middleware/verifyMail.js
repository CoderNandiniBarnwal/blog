import dotenv from "dotenv/config";
import nodemailer from "nodemailer";

// export const verifyMail = async (token, email) => {
//   const transport = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.mailUser,
//       pass: process.env.mailPass,
//     },
//   });
//   const configuretion = {
//     from: process.env.mailUser,
//     to: email,
//     subject: "Verification",
//     text: `Verify your account : ${token}`,
//   };
//   transport.sendMail(configuretion, function (err, info) {
//     if (err) {
//       console.log("Can't verify email");
//       throw new Error(err);
//     }
//     console.log("Mail verified successfully");
//     console.log(info);
//   });
// };

export const verifyMail = async (token, email) => {
  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.mailUser,
      pass: process.env.mailPass,
    },
  });

  const consfiguretion = {
    from: process.env.mailUser,
    to: email,
    title: "Verification",
    text: `Verify your account: http://localhost:5173/verify?token=${token}`,
  };
  transport.sendMail(consfiguretion, function (err, info) {
    if (err) {
      console.log("Can't verify email");
      throw new Error(err);
    }
    console.log("Mail verified successfully");
    console.log(info);
  });
};
