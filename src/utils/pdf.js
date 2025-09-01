import html2pdf from "html2pdf.js";

export async function exportPDF(elementId, fileName = "invoice.pdf") {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Sanitize unsupported color functions (like oklch) before rendering
  element.querySelectorAll("*").forEach((el) => {
    const style = getComputedStyle(el);

    // Replace invalid color formats with safe fallback
    if (style.color.includes("oklch")) {
      el.style.color = "black";
    }
    if (style.backgroundColor.includes("oklch")) {
      el.style.backgroundColor = "white";
    }
  });

  const opt = {
    margin: [12, 12, 12, 12],
    filename: fileName,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
  };

  try {
    await html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("PDF export failed:", error);
  }
}
