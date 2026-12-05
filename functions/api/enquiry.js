import {validateEnquiry} from './validation.mjs';
const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export async function onRequestPost({request,env}) {
 const origin=request.headers.get('origin');
 if(origin!==new URL(request.url).origin) return json({error:'Request origin is not permitted.'},403);
 if(!request.headers.get('content-type')?.includes('application/json'))return json({error:'Use a JSON request.'},415);
 // Optional Cloudflare rate limiting binding; configure ENQUIRY_RATE_LIMIT in the Pages project.
 if(env.ENQUIRY_RATE_LIMIT){const {success}=await env.ENQUIRY_RATE_LIMIT.limit({key:request.headers.get('cf-connecting-ip')||'unknown'});if(!success)return json({error:'Too many requests. Please try again later.'},429)}
 const body=await request.text();if(body.length>12000)return json({error:'Request is too large.'},413);
 let data;try{data=JSON.parse(body)}catch{return json({error:'Invalid request.'},400)}
 const error=validateEnquiry(data);if(error)return json({error},400);
 if(!env.RESEND_API_KEY||!env.ENQUIRY_TO_EMAIL||!env.ENQUIRY_FROM_EMAIL)return json({error:'Online enquiries are not connected yet. Your details have not been sent. Please use verified contact details when they are published.'},503);
 const labels={name:'Full name',businessName:'Business',email:'Email',phone:'Phone',businessType:'Business type',package:'Package',size:'Business size',system:'Current system',employees:'Employees',volume:'Monthly volume',services:'Services',message:'Overview and challenges',consultation:'Consultation requested'};
 const text=Object.entries(labels).map(([k,label])=>`${label}: ${Array.isArray(data[k])?data[k].join(', '):data[k]||'Not specified'}`).join('\n');
 try {const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.ENQUIRY_FROM_EMAIL,to:[env.ENQUIRY_TO_EMAIL],reply_to:data.email,subject:'New bookkeeping service enquiry',text})});if(!response.ok)return json({error:'The email provider could not accept this enquiry. It has not been confirmed as sent. Please try again later.'},502);const result=await response.json();if(!result.id)return json({error:'Email acceptance could not be verified. Please try again later.'},502);return json({accepted:true});}catch{return json({error:'Unable to reach the email provider. Your enquiry has not been confirmed. Please try again later.'},502)}
}
export const onRequestGet=()=>json({error:'Method not allowed.'},405);
