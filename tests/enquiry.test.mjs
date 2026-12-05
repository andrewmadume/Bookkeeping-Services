import test from 'node:test';
import assert from 'node:assert/strict';
import {validateEnquiry} from '../functions/api/validation.mjs';
const now=Date.now();const valid={name:'Test Person',businessName:'Test Business',email:'test@example.com',phone:'+27 11 000 0000',businessType:'Retail',package:'Starter',size:'Small team',message:'We need help organising monthly records.',services:['General bookkeeping'],consent:'yes',startedAt:now-10000};
test('accepts a complete general enquiry',()=>assert.equal(validateEnquiry(valid,now),null));
test('requires an explicit service selection',()=>assert.match(validateEnquiry({...valid,services:[]},now),/service/));
test('rejects malformed and oversized input',()=>{assert.match(validateEnquiry({...valid,email:'bad'},now),/email/);assert.match(validateEnquiry({...valid,message:'x'.repeat(3001)},now),/3,000/);assert.ok(validateEnquiry(null,now));});
test('rejects honeypot and rapid submissions',()=>{assert.ok(validateEnquiry({...valid,website:'spam'},now));assert.ok(validateEnquiry({...valid,startedAt:now},now));});
test('requires consent and valid package and employee count',()=>{assert.ok(validateEnquiry({...valid,consent:''},now));assert.ok(validateEnquiry({...valid,package:'invented'},now));assert.ok(validateEnquiry({...valid,employees:'-1'},now));});
