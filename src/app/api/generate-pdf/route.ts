import { NextResponse } from "next/server";
import puppeteer from "puppeteer";
import { generateResumeHtml } from "@/lib/pdfTemplates";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { resumeData, templateName } = body;

    if (!resumeData) {
      return NextResponse.json(
        { error: "Resume data is required" },
        { status: 400 }
      );
    }

    const htmlContent = generateResumeHtml(resumeData, templateName || "Classic", body.watermark !== false);

    // Launch a headless browser instance using Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-first-run',
        '--no-zygote'
      ],
    });
    
    const page = await browser.newPage();
    
    // Inject the raw built HTML
    await page.setContent(htmlContent, {
      waitUntil: "networkidle0",
    });

    // Emulate print CSS styles overrides gracefully
    await page.emulateMediaType('print');

    // Create standard formatted PDF Buffer
    const pdfBuffer = await page.pdf({
      format: "A4",
      preferCSSPageSize: true,
      printBackground: true, // Render background colors defined in the layout templates
      margin: {
        top: "0mm",
        right: "0mm",
        bottom: "0mm",
        left: "0mm",
      },
    });

    await browser.close();

    // Dynamically retrieve the user's name to set an appropriate default download filename
    const filename = resumeData.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`
      : "Resume.pdf";

    // Issue headers to immediately push download dialog box to the user on success
    return new NextResponse(Buffer.from(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
    
  } catch (error: unknown) {
    console.error("PDF Generation Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json(
      { error: "Failed to generate PDF.", details: errorMessage },
      { status: 500 }
    );
  }
}
