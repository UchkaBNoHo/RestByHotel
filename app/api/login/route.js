import { connectDB } from "@/lib/mongodb";
import userModel from "@/model/userModel";
import mongoose, { set } from "mongoose";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();

  try {
    const { data } = await req.json();
    // console.log(data.email, data.password);
    // console.log(req);

    if (!data.email.includes("@")) {
      return NextResponse.json(
        { error: "Имайл буруу байна!" },
        { status: 400 }
      );
    }

    const user = await userModel.findOne({ email: data.email });

    // DB-д тухайн email бүртгэлтэй эсэхийг шалгана
    if (!user) {
      return NextResponse.json(
        { error: "Имэйл бүртгэлгүй байна!" },
        { status: 400 }
      );
    }

    // Хэрэглэгчийн оруулсан нууц үгийг HASH хийсэн нууц үгтэй харьцуулна
    const isValid = await bcrypt.compare(data.password, user.password);

    if (!isValid) {
      return NextResponse.json(
        { error: "Нууц үг эсвэл имэйл буруу байна!" },
        { status: 400 }
      );
    }

    // Хэрвээ нууц үг таарч байвал хэрэглэгчийг нэвтрүүлэх бөгөөд хянах зорилгоор тусгай токен үүсгэнэ
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "10d",
    });

    // asynchronous
    const cookieAwait = await cookies();
    cookieAwait.set("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 10, // 10н минут
    });

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error }, { status: 400 });
  }
}
