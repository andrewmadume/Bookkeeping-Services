export const business = {
 name: 'Bookkeeping Services',
 tagline: 'Your Numbers. Our Expertise. Your Business Growth.',
 phone: import.meta.env.VITE_PHONE || '',
 whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '',
 email: import.meta.env.VITE_EMAIL || '',
 address: import.meta.env.VITE_ADDRESS || '',
 hours: import.meta.env.VITE_HOURS || '',
 siteUrl: import.meta.env.VITE_SITE_URL || '',
 // Add verified prices only. Empty values deliberately display “Request a quote”.
 prices: {} as Record<string,string>,
 socialLinks: [] as {label:string,url:string}[]
};
export function whatsappLink(service='bookkeeping and financial administration') {
 return /^\d{7,15}$/.test(business.whatsapp) ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(`Hello Bookkeeping Services. I would like to enquire about ${service}. Please assist me with your packages and pricing.`)}` : null;
}
