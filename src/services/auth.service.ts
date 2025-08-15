import prisma from '../config/prisma';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt';

interface AuthData {
  email: string;
  password: string;
}

export const register = async ({ email, password }: AuthData) => {
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, password: hashed } });
  return { message: 'User created', user };
};

export const login = async ({ email, password }: AuthData) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('User not found');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error('Invalid password');

  const token = generateToken({ id: user.id, email: user.email });
  return { token };
};