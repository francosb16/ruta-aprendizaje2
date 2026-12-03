const form = document.getElementById("reflection-form");
const status = document.getElementById("download-status");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function downloadWord(includeAnswers) {
  const reflections = Array.from(form.querySelectorAll(".reflection"));
  const reflectionHtml = reflections.map((reflection) => {
    const number = reflection.querySelector(".reflection-number").textContent.trim();
    const title = reflection.querySelector("h2").textContent.trim();
    const prompt = reflection.querySelector(".prompt").textContent.trim();
    const hint = reflection.dataset.hint;
    const answer = includeAnswers
      ? reflection.querySelector("textarea").value.trim()
      : "";
    const response = includeAnswers
      ? escapeHtml(answer || "(Sin respuesta)").replace(/\r?\n/g, "<br>")
      : "&nbsp;";

    return `<div class="reflection">
      <table class="reflection-heading"><tr>
        <td class="number-cell"><div class="reflection-number">${escapeHtml(number)}</div></td>
        <td>
          <p class="eyebrow">Reflexión ${escapeHtml(number)} de 3</p>
          <h2>${escapeHtml(title)}</h2>
          <p class="prompt">${escapeHtml(prompt)}</p>
        </td>
      </tr></table>
      <p class="tip">💡 <em>${escapeHtml(hint)}</em></p>
      <p class="response-label">Tu reflexión</p>
      <div class="response">${response}</div>
    </div>`;
  }).join("");

  const documentHtml = `<!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <style>
        @page WordSection1 { size: 210mm 297mm; margin: 10mm; }
        div.WordSection1 { page: WordSection1; }
        body { margin: 0; background: #edf3f0; color: #203b3a; font-family: Arial, Helvetica, sans-serif; font-size: 9pt; line-height: 1.35; }
        .questionnaire { width: 100%; border: 1px solid #d3ded8; background: #fff; }
        .intro { padding: 12pt 18pt 10pt; border-bottom: 1px solid #d3ded8; background: #f5f8f6; }
        .eyebrow { margin: 0 0 5pt; color: #0c756c; font-size: 8pt; font-weight: bold; letter-spacing: 1pt; text-transform: uppercase; }
        h1 { margin: 0; color: #203b3a; font-size: 21pt; line-height: 1.2; }
        .intro-copy { margin: 6pt 0 0; color: #58716e; }
        .reflection { padding: 11pt 18pt; border-bottom: 1px solid #d3ded8; }
        .reflection-heading { width: 100%; border-collapse: collapse; }
        .number-cell { width: 40pt; vertical-align: top; }
        .reflection-number { width: 28pt; height: 28pt; padding-top: 6pt; border-radius: 50%; background: #e4f1ed; color: #095e57; font-size: 12pt; font-weight: bold; text-align: center; }
        h2 { margin: 1pt 0 5pt; color: #095e57; font-size: 12pt; line-height: 1.25; }
        .prompt { margin: 0; color: #3e5653; }
        .tip { margin: 8pt 0 8pt 40pt; padding: 6pt 8pt; border-left: 3pt solid #d5aa45; background: #fbf8ef; color: #53605a; font-size: 8pt; }
        .response-label { margin: 0 0 4pt 40pt; color: #203b3a; font-size: 8pt; font-weight: bold; }
        .response { min-height: 55pt; margin-left: 40pt; padding: 6pt 8pt; border: 1px solid #d3ded8; background: #f7faf8; color: #203b3a; }
      </style>
    </head>
    <body><div class="WordSection1"><div class="questionnaire">
      <div class="intro">
        <p class="eyebrow">Cuestionario de reflexión · 3 preguntas</p>
        <h1>Salud mental en tu comunidad educativa</h1>
        <p class="intro-copy">Tómate un momento para observar las prácticas, enfoques y responsabilidades de tu establecimiento. No hay respuestas correctas o incorrectas: escribe desde tu experiencia.</p>
      </div>
      ${reflectionHtml}
    </div></div></body>
    </html>`;
  const file = new Blob(["\uFEFF" + documentHtml], {
    type: "application/msword;charset=utf-8"
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = includeAnswers
    ? "reflexiones_salud_mental_respuestas.doc"
    : "cuestionario_reflexiones_salud_mental_en_blanco.doc";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = includeAnswers
    ? "Se descargó el documento Word con tus respuestas."
    : "Se descargó el cuestionario en blanco en formato Word.";
}

document.getElementById("download-blank").addEventListener("click", () => {
  downloadWord(false);
});

document.getElementById("download-answers").addEventListener("click", () => {
  downloadWord(true);
});

document.getElementById("print-questionnaire").addEventListener("click", () => {
  window.print();
});
