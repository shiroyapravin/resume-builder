import { generateResumeHtml } from "@/lib/pdfTemplates";
import type { ResumeData } from "@/types/resume";

export async function downloadResumePdf(
  resumeData: ResumeData,
  templateName: string,
  watermark: boolean = false,
  customFilenameSuffix: string = ""
): Promise<void> {
  const baseName = resumeData.personalInfo?.fullName
    ? resumeData.personalInfo.fullName.replace(/\s+/g, "_")
    : "Resume";
  const filename = `${baseName}_Resume${customFilenameSuffix}.pdf`;

  try {
    // Attempt high-quality server-side PDF generation first
    const res = await fetch("/api/generate-pdf", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resumeData,
        templateName,
        watermark,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.warn(
        "Server PDF generation failed, switching to client-side fallback:",
        errorData.details || errorData.error || res.statusText
      );
      throw new Error("Server PDF generation failed");
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (serverError) {
    console.warn("Falling back to client-side PDF generation (html2pdf.js)...", serverError);

    try {
      const html2pdfModule = await import("html2pdf.js");
      const html2pdf = html2pdfModule.default || html2pdfModule;

      const htmlContent = generateResumeHtml(
        resumeData,
        templateName || "Classic Professional",
        watermark
      );

      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlContent, "text/html");

      const container = document.createElement("div");
      container.style.position = "absolute";
      container.style.left = "0px";
      container.style.top = "0px";
      container.style.width = "816px"; // Standard A4 width in px at 96 DPI
      container.style.opacity = "0.01";
      container.style.pointerEvents = "none";
      container.style.backgroundColor = "#ffffff";
      container.style.zIndex = "-9999";

      container.innerHTML = doc.body.innerHTML;
      document.body.appendChild(container);

      const targetElement = container.querySelector(".page") || container;

      // Inject style tags directly into the target element so html2canvas clones all CSS rules
      const styleTags = doc.head.querySelectorAll("style");
      styleTags.forEach((styleTag) => {
        targetElement.insertBefore(styleTag.cloneNode(true), targetElement.firstChild);
      });

      const opt: any = {
        margin: 0,
        filename: filename,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          scrollY: 0,
        },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      };

      await html2pdf().set(opt).from(targetElement as HTMLElement).save();
      document.body.removeChild(container);
    } catch (clientError) {
      console.error("Client-side PDF generation failed:", clientError);
      throw new Error("Failed to generate PDF document.");
    }
  }
}
