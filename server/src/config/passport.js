// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// import { ENV } from "./env.js";
// import userModel from "../models/user.model.js";
//
// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: ENV.GOOGLE_CLIENT_ID,
//       clientSecret: ENV.GOOGLE_CLIENT_SECRET,
//       callbackURL: ENV.GOOGLE_CALLBACK_URL,
//     },
//     async (_accessToken, _refreshToken, profile, done) => {
//       try {
//         const email = profile.emails?.[0]?.value?.trim().toLowerCase();
//         if (!email) {
//           return done(new Error("Google account did not provide an email address."));
//         }
//
//         let user = await userModel.findOne({
//           $or: [{ googleId: profile.id }, { email }],
//         });
//
//         if (user) {
//           if (!user.googleId) {
//             user.googleId = profile.id;
//             await user.save();
//           }
//           return done(null, user);
//         }
//
//         user = await userModel.create({
//           googleId: profile.id,
//           email,
//         });
//
//         return done(null, user);
//       } catch (error) {
//         return done(error);
//       }
//     },
//   ),
// );
//
// export default passport;
