import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Local import
import { prisma } from "../index";
import { sendVerificationEmail } from "../utils/mailer";
import { FRONTEND_URL } from "../utils/config.util";

type UserType = {
  name: string;
  email: string;
  password: string;
};

type LoginUserType = Omit<UserType, "name">;

export const createUser = async ({ name, email, password }: UserType) => {
  const userExist = await prisma.user.findUnique({ where: { email: email } });
  // 1) When user do not exist
  if (!userExist) {
    const hasshedPassword = await bcrypt.hash(password, 5);
    const user = await prisma.user.create({
      data: { name, email, password: hasshedPassword },
    });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
      expiresIn: "1h",
    });
    await prisma.user.update({
      where: { id: user.id },
      data: {
        verificationToken: token,
        tokenExpires: new Date(Date.now() + 3600_000),
      },
    });
    const verifyLink = `${FRONTEND_URL}/verify?token=${token}`;
    sendVerificationEmail(email, verifyLink);
    return true;
  } else if (userExist.isVerified === false) {
    const hasshedPassword = await bcrypt.hash(password, 5);
    const token = jwt.sign({ id: userExist.id }, process.env.JWT_SECRET!);
    await prisma.user.update({
      where: { id: userExist.id },
      data: {
        name,
        password: hasshedPassword,
        verificationToken: token,
        tokenExpires: new Date(Date.now() + 3600_000),
      },
    });
    const verifyLink = `${process.env.FRONTEND_URL}/verify?token=${token}`;
    sendVerificationEmail(email, verifyLink);
    return true;
  } else if (userExist.isVerified === true) {
    return false;
  }
};

export const logInUser = async ({ email, password }: LoginUserType) => {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, password: true, isVerified: true },
  });
  if (!user) {
    return "USER_DO_NOT_EXIST";
  }
  if (!user?.isVerified) {
    return "NOT_VERIFIED";
  }
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return "WRONG_PASSWORD";
  }
  return { id: user.id };
};
