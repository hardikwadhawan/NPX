const WEBHOOK_URL='https://script.google.com/macros/s/AKfycbwY0fKH1VTMnj_FWTU3VnSmxbP1NIoU2B015pU3oU3325KY9Zz0kSBg23VL2_0Xsla9/exec';
const fullName=document.getElementById('fullName');
const phoneNumber=document.getElementById('phoneNumber');
const sendOtpBtn=document.getElementById('sendOtpBtn');
const verifyOtpBtn=document.getElementById('verifyOtpBtn');
const otpSection=document.getElementById('otpSection');
const otpInput=document.getElementById('otpInput');
function validatePhone(p){return /^[6-9]\d{9}$/.test(p);}
sendOtpBtn.addEventListener('click',async()=>{if(fullName.value.trim().length<3){alert('Enter valid name');return;} if(!validatePhone(phoneNumber.value.trim())){alert('Enter valid phone');return;} const r=await fetch(WEBHOOK_URL,{method:'POST',body:JSON.stringify({action:'send_otp',phone:phoneNumber.value.trim()})}); const j=await r.json(); if(j.success){otpSection.classList.remove('hidden'); alert('OTP sent');} else {alert('OTP failed');}});
verifyOtpBtn.addEventListener('click',async()=>{const otp=otpInput.value.trim(); if(otp.length!==6){alert('Enter valid OTP');return;} let r=await fetch(WEBHOOK_URL,{method:'POST',body:JSON.stringify({action:'verify_otp',phone:phoneNumber.value.trim(),otp})}); let j=await r.json(); if(!j.success){alert('Invalid OTP');return;} r=await fetch(WEBHOOK_URL,{method:'POST',body:JSON.stringify({action:'save_lead',full_name:fullName.value.trim(),phone_number:phoneNumber.value.trim()})}); j=await r.json(); if(j.success){window.location='thank-you.html';} else {alert('Lead save failed');}});