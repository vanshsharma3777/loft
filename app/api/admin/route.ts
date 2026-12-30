import { db } from "@/lib/db";
import { feedback } from "@/lib/schema";
import { desc } from "drizzle-orm";
import { currentUser } from "@/lib/identity";
import { consume } from "@/lib/rate-limit";
import { NextResponse } from "next/server";

export async function POST(req: Request, res: Response) {
  if (!(await currentUser())) {
    return NextResponse.json({ success: false, message: "Sign in first" }, { status: 401 });
  }
  try {
    await consume(req, null, "feedback");
  } catch {
    return NextResponse.json({ success: false, message: "Too many tries. Wait a minute." }, { status: 429 });
  }
  const data = await req.json();
  if (!data) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid or empty JSON body",
      },
      { status: 400 },
    );
  }

  const username = data.username;
  const password = data.password;


  if (!password || password.length == 0 || !username || username.length == 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Kindly enter the credentials",
      },
      { status: 400 },
    );
  }

  const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;
  if (ADMIN_USERNAME !== username || ADMIN_PASSWORD !== password) {
    return NextResponse.json(
      {
        success: false,
        message: "Wrong credentials"
      },
      { status: 501 },
    );
  }
  try {

    const feedbacks = await db
      .select()
      .from(feedback)
      .orderBy(desc(feedback.createdAt));
    return NextResponse.json({
      success: true,
      data: feedbacks,
    });
  } catch (err) {
    console.log(err)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch feedback",
      },
      { status: 500 },
    );
  }
}
