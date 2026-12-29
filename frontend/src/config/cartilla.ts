/**
 * Cartilla descargable.
 *
 * Para publicarla: copiar el PDF en `frontend/public/` y poner aquí su ruta,
 * por ejemplo "/cartilla.pdf". Mientras esté vacía, la pestaña no se muestra.
 */
export const cartilla: { title: string; description: string; pdfUrl: string; downloadName: string } = {
  title: "Cartilla",
  description: "Descarga la cartilla en PDF para leerla a tu ritmo, imprimirla o compartirla.",
  pdfUrl: "",
  downloadName: "cartilla-waldo-largo.pdf",
};

export const hasCartilla = cartilla.pdfUrl !== "";
