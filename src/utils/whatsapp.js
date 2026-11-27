export function buildWhatsAppUrl(
  phoneNumber,
  message = "Halo Admin JerseyKu, saya ingin menyewa jersey olahraga di Purwokerto."
) {
  const cleanPhone = String(phoneNumber || "81325885546").replace(/\D/g, "");
  const encodedText = encodeURIComponent(message);
  return `https://api.whatsapp.com/send/?phone=${cleanPhone}&text=${encodedText}&type=phone_number&app_absent=0`;
}
