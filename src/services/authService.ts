import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { signToken, type JwtPayload } from "../lib/jwt.js";
import { AppError } from "../middleware/errorHandler.js";

function toPublicUser(user: { _id: { toString(): string }; name: string; email: string; avatar?: string | null }) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    avatar: user.avatar ?? undefined,
  };
}

export async function registerUser(input: { name: string; email: string; password: string }) {
  const existing = await User.findOne({ email: input.email.toLowerCase() });
  if (existing) throw new AppError("Email already registered", 409);

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await User.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
  });

  const payload: JwtPayload = {
    sub: user._id.toString(),
    email: user.email,
    name: user.name,
  };
  return { user: toPublicUser(user), token: signToken(payload) };
}

export async function loginUser(input: { email: string; password: string }) {
  const user = await User.findOne({ email: input.email.toLowerCase() });
  if (!user?.passwordHash) throw new AppError("Invalid email or password", 401);

  const ok = await bcrypt.compare(input.password, user.passwordHash);
  if (!ok) throw new AppError("Invalid email or password", 401);

  const payload: JwtPayload = {
    sub: user._id.toString(),
    email: user.email,
    name: user.name,
  };
  return { user: toPublicUser(user), token: signToken(payload) };
}

export async function findOrCreateGoogleUser(input: {
  email: string;
  name: string;
  googleId: string;
  avatar?: string;
}) {
  let user = await User.findOne({
    $or: [{ email: input.email.toLowerCase() }, { googleId: input.googleId }],
  });

  if (!user) {
    user = await User.create({
      name: input.name,
      email: input.email.toLowerCase(),
      googleId: input.googleId,
      avatar: input.avatar,
    });
  } else {
    if (!user.googleId) user.googleId = input.googleId;
    if (input.avatar && !user.avatar) user.avatar = input.avatar;
    await user.save();
  }

  const payload: JwtPayload = {
    sub: user._id.toString(),
    email: user.email,
    name: user.name,
  };
  return { user: toPublicUser(user), token: signToken(payload) };
}

export async function getUserById(id: string) {
  const user = await User.findById(id);
  if (!user) throw new AppError("User not found", 404);
  return toPublicUser(user);
}
