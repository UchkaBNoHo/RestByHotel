import { connectDB } from "@/lib/mongodb";
import userModel from "@/model/userModel";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req) {
  await connectDB();
  try {
    const { data } = await req.json();
    // console.log(data);

    const user = await userModel.findOne({ email: data.email });
    if (user) {
      return NextResponse.json(
        { message: "Email burtgeltei baina!" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await userModel.create({
      username: data.username,
      email: data.email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { userId: newUser._id, userRole: newUser.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "10d",
      }
    );

    const cookieAwait = await cookies();

    cookieAwait.set("token", token, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 10,
    });

    return NextResponse.json(newUser, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error }, { status: 400 });
  }
}
