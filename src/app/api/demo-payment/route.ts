import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, resumeId } = body;

    if (!email || !resumeId) {
      return NextResponse.json(
        { error: "Email and Resume ID are required" },
        { status: 400 }
      );
    }

    // Simulate payment processing delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulate successful transaction
    const transactionId = `DEMO-${uuidv4().substring(0, 8).toUpperCase()}`;

    return NextResponse.json({
      status: "success",
      transactionId,
      message: "Payment processed successfully (Demo Mode)",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
