import { Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  // ค้นหาผู้ใช้โดยใช้อีเมล
  findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  // ค้นหาผู้ใช้โดยใช้อีเมล รวมถึงรหัสผ่านที่ถูกซ่อนไว้
  findByEmailWithPassword(email: string) {
    return this.userModel.findOne({ email }).select('+passwordHash').exec();
  }

  // สร้างผู้ใช้ใหม่
  create(data: { email: string; passwordHash: string }) {
    return this.userModel.create(data);
  }
}
