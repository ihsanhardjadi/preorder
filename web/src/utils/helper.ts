export const openWhatsApp = (phone: string) => {
    let cleaned = phone.replaceAll(/\D/g, "");
    if (cleaned.startsWith("0")) {
        cleaned = "62" + cleaned.slice(1);
    }
    window.open(`https://wa.me/${cleaned}`, "_blank");
};