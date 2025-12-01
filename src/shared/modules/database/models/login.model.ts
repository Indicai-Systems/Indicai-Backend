import mongoose from 'mongoose';

export class LoginModel {
  id: string;
  userUuid: string;
  email: string;
  password: string | null;
  googleId: string | null;
  createdAt: Date;
}
