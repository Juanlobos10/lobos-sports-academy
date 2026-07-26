// Datos de contacto centralizados. Reemplazar por los datos reales de la agencia.
export const CONTACT = {
  whatsappNumber: "15092007781",
  whatsappDisplay: "+1 509 200-7781",
  email: "juanlobos.jl10@gmail.com",
  instagram: "@_juan.lobos",
  instagramUrl: "https://instagram.com/_juan.lobos",
};

export function whatsappLink(message = "Hola, quiero información sobre el proceso de becas.") {
  const text = encodeURIComponent(message);
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${text}`;
}
