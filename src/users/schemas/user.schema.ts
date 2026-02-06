// src/users/schemas/user.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({
    required: true, // อีเมลเป็นฟิลด์ที่จำเป็นต้องมี
    unique: true, // ระบบนี้จะไม่อนุญาตให้มีอีเมลซ้ำกัน
    lowercase: true, // แปลงอีเมลเป็นตัวพิมพ์เล็กทั้งหมด
    trim: true, // ลบช่องว่างที่ไม่จำเป็น
    index: true, // สร้างดัชนีเพื่อเพิ่มประสิทธิภาพการค้นหา
  })
  email: string;

  @Prop({ required: true, select: false }) // รหัสผ่านเป็นฟิลด์ที่จำเป็นและจะไม่ถูกเลือกโดยค่าเริ่มต้นเมื่อดึงข้อมูลผู้ใช้
  passwordHash: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
