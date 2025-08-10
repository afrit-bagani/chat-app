import { Request, Response } from "express";
import z from "zod";
import jwt from "jsonwebtoken";

// Local import
import { ApiError, ApiResponse } from "../utils/response.util";
import { createUser, logInUser } from "../db/auth.db";
import { getErrorMessage } from "../utils/error.util";
import { ACCESS_TOKEN, ACCESS_TOKEN_EXPIRY } from "../utils/config.util";
import { sendVerificationEmail } from "../utils/mailer";

export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  const registerSchema = z.object({
    name: z
      .string()
      .min(3, "Name will be minimun 3 char")
      .max(20, "Name will not be more than 20 char long"),
    email: z.email().max(40, "Email will not be more than 20 char long"),
    password: z
      .string()
      .min(8, "Password will be minimum 8 char")
      .max(50, "Password will not be more than 50 char long"),
  });
  const parsedData = registerSchema.safeParse(req.body);

  if (!parsedData.success) {
    const firstIssue = parsedData.error.issues?.[0];
    const message = firstIssue.message ?? "Invalid input";

    return res.status(400).json(ApiError(message, parsedData.error.format()));
  }

  try {
    const isUserCreated = await createUser({ name, email, password });
    if (!isUserCreated) {
      return res.status(400).json(ApiError("User alreday exist"));
    }
    return res.status(201).json(ApiResponse("Check your email to verify user"));
  } catch (error) {
    console.error(`Error while creating user for email: ${email} \n`, error);
    return res
      .status(500)
      .json(ApiError("Internal server error", getErrorMessage(error)));
  }
};

export const logInUserController = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const loginSchema = z.object({
    email: z.email().max(40, "Email will not be more than 20 char long"),
    password: z
      .string()
      .min(8, "Password will be minimum 8 char")
      .max(50, "Password will not be more than 50 char long"),
  });

  const parsedData = loginSchema.safeParse(req.body);
  const firstIssue = parsedData.error?.issues?.[0];
  const message = firstIssue?.message ?? "Invalid input";
  if (!parsedData.success) {
    return res.status(400).json(ApiError(message, parsedData.error.format()));
  }
  try {
    const user = await logInUser({ email, password });
    if (user === "USER_DO_NOT_EXIST") {
      return res.status(400).json(ApiError("User do not exist, sign in first"));
    } else if (user === "NOT_VERIFIED") {
      return res
        .status(400)
        .json(ApiError("User is not verified, go to sign up page"));
    } else if (user === "WRONG_PASSWORD") {
      return res.status(400).json(ApiError("Wrong password"));
    }

    const accessToken = jwt.sign({ id: user.id }, ACCESS_TOKEN as jwt.Secret, {
      expiresIn: ACCESS_TOKEN_EXPIRY as jwt.SignOptions["expiresIn"],
    });
    return res
      .status(200)
      .cookie("accessToekn", accessToken, {
        maxAge: 180 * 24 * 60 * 60 * 1000,
      })
      .json(ApiResponse("User is signed in", user));
  } catch (error) {
    console.error(`Error while login user for email: ${email}: \n`, error);
    return res
      .status(500)
      .json(ApiError("Internal server error", getErrorMessage(error)));
  }
};
