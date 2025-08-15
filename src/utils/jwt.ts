import jwt from 'jsonwebtoken';
import { ENV } from '../config/env';

export const generateToken = (payload: object, expiresIn = '1d') => {
  return jwt.sign(payload, ENV.JWT_SECRET, { expiresIn });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, ENV.JWT_SECRET);
};