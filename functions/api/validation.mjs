export function validateEnquiry(data, now=Date.now()) {
 if(!data || typeof data!=='object' || Array.isArray(data)) return 'Invalid request.';
 if(data.website) return 'Unable to process this enquiry.';
 if(!Number.isFinite(data.startedAt) || now-data.startedAt<3000 || now-data.startedAt>86400000) return 'Please take a moment to complete the form, then try again.';
 for(const k of ['name','businessName','email','phone','businessType','package','size','message']) if(typeof data[k]!=='string'||!data[k].trim()) return 'Please complete all required fields.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.email.length>200) return 'Enter a valid email address.';
 if(data.phone.length>60||!/[0-9]{3}/.test(data.phone.replace(/[\s()+.-]/g,''))) return 'Enter a valid phone number.';
 if(data.message.trim().length<20||data.message.length>3000) return 'Please describe your needs in 20 to 3,000 characters.';
 if(data.consent!=='yes') return 'Please accept the privacy notice.';
 const allowed=['General bookkeeping','Accounts payable','Accounts receivable','Payroll administration','Financial reporting','Tax record support','Invoicing & administration','Setup & catch-up'];
 if(!Array.isArray(data.services)||!data.services.length||data.services.length>8||data.services.some(x=>!allowed.includes(x))) return 'Select at least one valid service.';
 if(!['Starter','Standard','Premium','Payroll','Custom business','Help me choose'].includes(data.package)) return 'Select a valid package.';
 if(data.employees!==undefined&&data.employees!==''&&(!/^\d+$/.test(String(data.employees))||Number(data.employees)>100000)) return 'Enter a valid employee count.';
 for(const [key,value] of Object.entries(data)) if(!['message','services','startedAt'].includes(key)&&(typeof value!=='string'||value.length>200)) return 'One or more fields are too long or invalid.';
 return null;
}
