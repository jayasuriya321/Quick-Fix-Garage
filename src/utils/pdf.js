import html2pdf from "html2pdf.js";

export async function exportPDF(elementId, fileName = "invoice.pdf") {
  const element = document.getElementById(elementId);
  if (!element) {
    console.warn(`Element #${elementId} not found`);
    return;
  }

  // Fix unsupported color functions (like oklch)
  element.querySelectorAll("*").forEach((el) => {
    const style = getComputedStyle(el);
    if (/oklch/i.test(style.color)) el.style.color = "#000";
    if (/oklch/i.test(style.backgroundColor)) el.style.backgroundColor = "#fff";
  });

  const options = {
    margin: [12, 12, 12, 12],
    filename: fileName,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: "#fff" },
    jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["avoid-all", "css", "legacy"] },
  };

  try {
    await html2pdf().set(options).from(element).save();
    console.log(`✅ PDF exported: ${fileName}`);

    // Restore button color in case of first-time issue
    const btn = document.querySelector(".no-print");
    if (btn) btn.classList.add("bg-green-600");
  } catch (error) {
    console.error("❌ PDF export failed:", error);
  }
}
