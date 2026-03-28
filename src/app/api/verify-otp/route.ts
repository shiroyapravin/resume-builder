import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { otp, email } = body;

    if (!otp) {
      return NextResponse.json({ error: "OTP is required" }, { status: 400 });
    }

    // In a real app, you'd fetch the OTP from a database and compare.
    // In this demo mode, we use '123456' as the master verification code.
    const MASTER_OTP = "123456";

    // Simulate verification delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (otp === MASTER_OTP) {
      return NextResponse.json({
        status: "success",
        message: "OTP verified",
      });
    } else {
      return NextResponse.json(
        { error: "Invalid OTP. Please try again or use 123456 for demo." },
        { status: 400 }
      );
    }
  } catch (error) {
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
