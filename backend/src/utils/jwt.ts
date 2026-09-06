// import jwt from "jsonwebtoken";
// import { UserRole } from "../models/user.model.js";

// interface TokenPayload {
//   userId: string;
//   role: UserRole;
// }

// export function generateAccessToken(
//   payload: TokenPayload
// ): string {
//   const secret = process.env.JWT_ACCESS_SECRET;

//   if (!secret) {
//     throw new Error("JWT_ACCESS_SECRET não configurado.");
//   }

//   return jwt.sign(payload, secret, {
//     expiresIn: "15m"
//   });
// }

// export function generateRefreshToken(
//   payload: TokenPayload
// ): string {
//   const secret = process.env.JWT_REFRESH_SECRET;

//   if (!secret) {
//     throw new Error("JWT_REFRESH_SECRET não configurado.");
//   }

//   return jwt.sign(payload, secret, {
//     expiresIn: "7d"
//   });
// }

import jwt, { SignOptions } from "jsonwebtoken";
import { UserRole } from "../models/user.model.js";

interface TokenPayload {
  userId: string;
  role: UserRole;
}

export function generateAccessToken(
  payload: TokenPayload
): string {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error(
      "JWT_ACCESS_SECRET não configurado."
    );
  }

  const options: SignOptions = {
    expiresIn: "15m"
  };

  return jwt.sign(payload, secret, options);
}

export function generateRefreshToken(
  payload: TokenPayload
): string {
  const secret = process.env.JWT_REFRESH_SECRET;

  if (!secret) {
    throw new Error(
      "JWT_REFRESH_SECRET não configurado."
    );
  }

  const options: SignOptions = {
    expiresIn: "7d"
  };

  return jwt.sign(payload, secret, options);
}