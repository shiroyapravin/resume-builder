import { NextResponse } from "next/server";

// In a real app, you'd use a database or Redis to store OTPs temporarily.
// For this demo, we'll just log it and assume the verify API knows it.
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Log to console so the developer can see it
    console.log(`[DEMO OTP] To: ${email} | OTP: ${otp}`);
    
    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({
      status: "success",
      message: "OTP sent to your email (Check console for demo OTP)",
      // In demo mode, we can return it for easy testing if needed, 
      // but let's keep it 'secure' for the UI.
      demo_otp_visible_in_console: true 
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
