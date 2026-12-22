
'use strict';
const GOOGLE_SCRIPT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbx3AUe6p-UdlQ1B_L4ZfEv3kiGcI1Tjh_mgNKO5MokTIua0lbY7wZVUHAyKKplvU7w/exec";
        
        
function generateCustomOrderId(fullName, mobile) {
            let nameParts = fullName.trim().split(' '); 
            let initials = (nameParts[0] ? nameParts[0][0] : '') + (nameParts[1] ? nameParts[1][0] : '');
            initials = initials.toUpperCase() || 'XX'; 
            let phoneStr = mobile.trim(); 
            let last4 = phoneStr.length >= 4 ? phoneStr.slice(-4) : '0000';
            let timeCode = Date.now().toString().slice(-5); 
            return `ORD-${initials}${last4}-${timeCode}`;
        }

        
const $=id=>document.getElementById(id),money=n=>'₹'+(498*n).toLocaleString('en-IN');
function show(id){
 const d=$(id);
 clearInterval(rotationTimer);if(!d.open)d.showModal();
}
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{
 if(e.target===d&&!busy){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){if(d.id==='checkout')dismissCheckout();else d.close()}}
});
function filterLinks(value){
 const term=value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');
 let count=0;
 for(const a of $('results').children){
 const label=a.textContent+(a.hash==='#ingredients'?$('ingredients').textContent:'');
 a.hidden=!label.toLowerCase().replace(/[^a-z0-9]/g,'').includes(term);
 if(!a.hidden)count++
 }
 $('empty').hidden=count>0
}
const slides=[
 ['Sukh Healthcare','Kama-XXX Gold','Ayurvedic proprietary medicine','5 capsules per pack · ₹498','SHOP NOW','product'],
 ['Inside the pack','Ayurvedic Herbs','Ashwagandha, Shilajit & Safed Musli','See the full list on the label','INGREDIENTS','ingredients'],
 ['Delivered with care','Discreet Packing','Delivery in 5–7 business days','Cash on delivery · ₹620 on Amazon','DELIVERY INFO','deliveryInfo'],
 ['Kama-XXX Gold','5 Capsules','One pack · ₹498 including GST','Save ₹401 on the MRP of ₹899','VIEW PACK','product'],
 ['Pay online with','Razorpay','UPI, cards and netbanking','Online price · ₹498 per pack','SHOP NOW','product']
];
let current=0,rotationTimer,nextTimer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function restart(){
 clearInterval(rotationTimer);clearTimeout(nextTimer);
 if(!paused&&!document.hidden&&!document.querySelector('dialog[open]')){
  if(!navigator.connection?.saveData)nextTimer=setTimeout(()=>prepareSlide((current+1)%slides.length),3600);
  rotationTimer=setInterval(()=>rotate(1),5500)
 }
}
let slideRequest=0;
function prepareSlide(i){
 const pic=$('scenes').children[i];
 if(pic&&pic.dataset.src){
  pic.srcset=pic.dataset.srcset;pic.src=pic.dataset.src;
  delete pic.dataset.src;delete pic.dataset.srcset;
 }
 return pic
}
async function slide(i){
 const serial=++slideRequest;
 const pic=prepareSlide(i);
 if(!pic)return;
 if(!pic.complete&&pic.decode){
  try{await pic.decode()}catch{}
 }
 if(serial!==slideRequest||pic.complete&&!pic.naturalWidth)return;
 current=i;
 const info=slides[i];
 ['intro','headline','tagline','offer','shop'].forEach((id,j)=>$(id).textContent=info[j]);
 $('shop').href='#'+info[5];
 $('shop').onclick=()=>{if(info[5]!=='product')$(info[5]).open=true};
 [...$('dots').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 [...$('scenes').children].forEach((pic,j)=>{
  pic.classList.toggle('active',j===i);
  pic.setAttribute('aria-hidden',j!==i)
 });
 restart()
}
function rotate(delta){slide((current+delta+slides.length)%slides.length)}
function pauseState(){
 $('playSlides').textContent=paused?'▶':'Ⅱ';
 $('playSlides').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');
 restart()
}
$('playSlides').onclick=()=>{paused=!paused;pauseState()};
$('shop').onmouseenter=()=>clearInterval(rotationTimer);
$('shop').onmouseleave=restart;
$('campaign').onfocusin=()=>clearInterval(rotationTimer);
$('campaign').onfocusout=restart;
document.addEventListener('visibilitychange',restart);
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',restart));
pauseState();
let x0;
$('campaign').ontouchstart=e=>x0=e.touches[0].clientX;
$('campaign').ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-x0;
 if(Math.abs(dx)>50){if(e.cancelable)e.preventDefault();rotate(dx<0?1:-1)}
};

let index=0,startX;
const photos=Array.from({length:5},(_,i)=>'kama-assets-v9/product-'+i+'-');
function select(i){
 index=(i+photos.length)%photos.length;
 const main=$('mainPic');
 if(main.getAttribute&&main.getAttribute('src')!==photos[index]+'640.webp'){
  main.srcset=[420,640,900].map(w=>photos[index]+w+'.webp '+w+'w').join(', ');
  main.src=photos[index]+'640.webp'
 }
 $('mainPic').alt=['Sukh Kama-XXX Gold bottle with Ayurvedic herbs and five capsules','Kama-XXX Gold pack and ingredients','Kama-XXX Gold product information','Kama-XXX Gold information panel','Kama-XXX Gold herbal composition'][index];
 [...$('thumbs').children].forEach((b,j)=>b.setAttribute('aria-pressed',index===j));
}
photos.forEach((url,i)=>{
 const b=document.createElement('button'),img=new Image();
 b.setAttribute('aria-label','Product photo '+(i+1));img.alt='';img.width=144;img.height=144;img.loading='lazy';img.decoding='async';img.fetchPriority='low';img.src=url+'144.webp';b.append(img);b.onclick=()=>select(i);$('thumbs').append(b)
});
select(0);
$('photo').ontouchstart=e=>startX=e.touches[0].clientX;
$('photo').ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45){if(e.cancelable)e.preventDefault();select(index+(dx<0?1:-1))}};
$('photo').onclick=()=>{$('large').src=photos[index]+'1254.webp';show('zoom')};
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,value){try{localStorage.setItem(key,value)}catch{}}
let q=1,n=1,busy=false;
function step(id,value,change){
 if(!$(id).children.length){
 $(id).className='step';
 $(id).innerHTML='<button aria-label="Decrease quantity">−</button><b aria-live="polite"></b><button aria-label="Increase quantity">+</button>';
 }
 const [minus,out,plus]=$(id).children;
 minus.disabled=value<=1;plus.disabled=value>=10;out.textContent=value;
 minus.onclick=()=>change(value-1);plus.onclick=()=>change(value+1)
}
function setQty(value){
 q=value;step('step',q,setQty);
 $('packs').textContent=q+' pack'+(q===1?'':'s')+' · '+q*5+' capsules';
 document.querySelectorAll('.total').forEach(el=>el.textContent=money(q))
}
setQty(q);
function sticky(){
 const mobile=matchMedia('(max-width:800px)').matches;
 $('bar').hidden=!mobile&&$('actions').getBoundingClientRect().bottom>0
}
if('IntersectionObserver' in window){
 const watchActions=new IntersectionObserver(()=>sticky());
 watchActions.observe($('actions'));
}else addEventListener('scroll',sticky,{passive:true});
addEventListener('resize',sticky);sticky();
let sdk;
function gateway(){
 if(window.Razorpay)return Promise.resolve();
 if(!sdk)sdk=new Promise((resolve,reject)=>{
 const tag=document.createElement('script');
 const timer=setTimeout(()=>reject(Error()),12000);
 tag.src='https://checkout.razorpay.com/v1/checkout.js';
 tag.onload=()=>{clearTimeout(timer);window.Razorpay?resolve():reject(Error())};
 tag.onerror=()=>{clearTimeout(timer);reject(Error())};
 document.head.append(tag)
 }).catch(err=>{sdk=null;throw err});
 return sdk
}
function buy(value){
 n=value;
 $('summary').textContent=n+' pack'+(n===1?'':'s')+' · '+(n*5)+' capsules';
 $('orderTotal').textContent=money(n);
 const base=Math.round(49800*n/1.18);
 $('tax').textContent='Base ₹'+(base/100).toFixed(2)+' + GST (18%) ₹'+((49800*n-base)/100).toFixed(2);
 loading(false);$('issue').textContent='';show('checkout');$('checkout').scrollTop=0;$('checkoutBody').scrollTop=0;gateway().catch(()=>{})
}
function editQty(){$('checkout').close();$('step').scrollIntoView({block:'center'})}
function loading(value){
 busy=value;$('checkout').querySelector('.codLink').hidden=value;$('payText').textContent=value?'Connecting…':'Pay with your fav option';
 $('checkout').querySelectorAll('input,textarea,button').forEach(el=>el.disabled=value)
}
function dismissCheckout(){
 const panel=$('checkout');
 if(busy||panel.classList.contains('leaving'))return;
 const finish=()=>{panel.close();panel.classList.remove('leaving')};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish();
 panel.classList.add('leaving');
 setTimeout(finish,185)
}
$('checkout').oncancel=e=>{e.preventDefault();dismissCheckout()};
function validate(form){
 for(const field of form.querySelectorAll('input,textarea')){
 let v=field.value.trim();
 if(field.name==='phone'){
 v=v.replace(/[\s()-]/g,'').replace(/^(?:\+?91|0)(?=\d{10}$)/,'');
 if(!/^[6-9]\d{9}$/.test(v))field.setCustomValidity('Enter a 10-digit Indian mobile number starting with 6–9.')
 }
 if(!v||v.length<field.minLength)field.setCustomValidity('Please complete this field.');
 field.value=v;field.oninput=()=>field.setCustomValidity('')
 }
 return form.reportValidity()
}
function post(data){
 return fetch(GOOGLE_SCRIPT_WEB_APP_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(data),keepalive:true,signal:window.AbortSignal?.timeout?.(18000)})
}
$('delivery').onsubmit=async e=>{
 e.preventDefault();
 if(busy||$('checkout').classList.contains('leaving')||!validate(e.target))return;
 const {name,email,phone,address}=Object.fromEntries(new FormData(e.target));
 const orderId=generateCustomOrderId(name,phone),amount=(498*n).toFixed(2),product='Kama-XXX-Gold (Qty: '+n+') | Delivery: Standard';
 let paid=false,failed=false;
 function recover(msg){loading(false);show('checkout');$('issue').textContent=msg;$('issue').scrollIntoView({block:'nearest'})}
 loading(true);$('issue').textContent='';
 try{
 await gateway();
 const rzp=new Razorpay({
 key:'rzp_live_T2BkTwTbh69R4C',currency:'INR',amount:49800*n,name:'Sukh Healthcare',description:product,image:'https://sukhhealthcare.com/sukh.png',
 prefill:{name,email,contact:phone},notes:{shipping_address:address,custom_order_id:orderId},theme:{color:'#1A362D'},
 modal:{ondismiss(){if(!paid)recover(failed?'Payment failed. If debited, contact support before retrying.':'Payment cancelled. Your details are still here.')}} ,
 handler:async response=>{
 if(paid)return;
 if(!response.razorpay_payment_id){recover('Payment status unknown. Please contact support before paying again. Order '+orderId);return}
 paid=true;loading(false);
 const txnId=response.razorpay_payment_id;
 $('reference').textContent='Order ID: '+orderId;
 $('transaction').textContent='Payment ID: '+txnId+' · ₹'+amount;
 $('sync').textContent='Save these IDs for tracking. Sending payment details…';
 setQty(1);$('delivery').reset();show('receipt');
 try{
 await post({action:'updatePayment',orderId,phone,amount,status:'Completed (Paid)',txnId});
 $('sync').textContent='Keep these IDs for tracking. Contact support if you do not receive your order confirmation.'
 }catch{$('sync').textContent='Payment received, but the update could not be sent. Do not pay again. Share both IDs with support.'}
 if(typeof window.fbq==='function')fbq('track','Purchase',{value:Number(amount),currency:'INR'})
 }});
 rzp.on('payment.failed',()=>{failed=true});
 await post({action:'createOrder',orderId,name,phone,email,address,product,qty:String(n),amount,status:'Pending (Payment Initialized)',txnId:''});
 $('checkout').close();rzp.open()
 }catch{recover('Could not open payment. Check your connection and try again, or email healthcaresukh@gmail.com.')}
};
// Keep the existing Apps Script request format. Never publish a local copy.
const reviewKey='sukh_reviewed',pendingKey='sukh_gold_pending_at';
const formReview=$('feedback'),sendReview=formReview.querySelector('button');
let submitting=false,lockedHere=false,submittedAt='',candidate=null,confirmed=false;
let reviewRows=[],showCount=6,loaded=false,sequence=0,recheckTimer,attempt=0,lastFetch=0;
const submitted=()=>lockedHere||read(reviewKey)==='true';
function pendingDate(){return submittedAt||read(pendingKey)||''}
function reviewState(){
 const locked=submitted();
 formReview.hidden=locked;
 sendReview.disabled=locked||submitting;
 $('writeReview').disabled=locked||submitting;
 $('writeReview').textContent=locked?(confirmed?'Reviewed':'Review sent'):(submitting?'Sending…':'Write a review');
 if(locked){
  $('feedbackInfo').textContent=confirmed?'Thank you! Your review is now visible below.':
   pendingDate()?'Your review was sent. It will appear here once it is published.':'You have already sent a review. Thank you!';
 }else if(submitting)$('feedbackInfo').textContent='Sending your review…';
}
function reviewOpen(){
 if(submitted()||submitting){reviewState();return}
 $('feedbackInfo').textContent='';reviewState();show('review')
}
function sameReview(row){
 const at=Date.parse(pendingDate());
 if(!Number.isFinite(at))return false;
 const recorded=Date.parse(row.date);
 if(!candidate)return recorded===at;
 const norm=x=>String(x??'').trim().replace(/\s+/g,' ');
 return norm(row.text)===norm(candidate.text)&&norm(row.name)===norm(candidate.name)
  &&Number(row.rating)===Number(candidate.rating)
  &&(!Number.isFinite(recorded)||recorded>=at-300000);
}
function rememberReview(){
 lockedHere=true;save(reviewKey,'true');
}
function scheduleCheck(){
 clearTimeout(recheckTimer);
 if(confirmed||!pendingDate()||attempt>=6)return;
 const delay=[1500,3500,8000,15000,30000,60000][attempt++];
 recheckTimer=setTimeout(()=>{if(!document.hidden)reviews()},delay)
}
async function publishReview(){
 if(submitted())return;
 const payload={action:'addReview',...Object.fromEntries(new FormData(formReview)),date:new Date().toISOString()};
 if(navigator.onLine===false){$('feedbackInfo').textContent='You are offline. Reconnect and try again.';return}
 // The no-cors POST can be opaque. Use getReviews to verify public visibility.
 candidate={name:payload.name,text:payload.text,rating:payload.rating};
 submittedAt=payload.date;
 try{
  const response=await post(payload);
  if(response.type!=='opaque'&&!response.ok)throw Error('Submission failed');
 }catch{
  await reviews();
  if(!confirmed){
   submittedAt='';candidate=null;clearTimeout(recheckTimer);
   $('feedbackInfo').textContent='Could not confirm delivery. Check the reviews before trying again.';
   return;
  }
 }
 if(!confirmed){save(pendingKey,submittedAt);rememberReview()}
 formReview.reset();reviewState();
 attempt=0;
 if(!confirmed)void reviews();
}
formReview.onsubmit=async e=>{
 e.preventDefault();
 if(submitting||submitted()||!validate(formReview))return;
 submitting=true;reviewState();
 try{
  if(navigator.locks?.request)await navigator.locks.request('sukh-kama-gold-review',publishReview);
  else await publishReview();
 }catch{
  $('feedbackInfo').textContent='Could not send your review. Please check your connection.'
 }finally{ submitting=false;reviewState() }
};
window.addEventListener('storage',e=>{
 if(e.key!==reviewKey&&e.key!==pendingKey)return;
 reviewState();
 if(submitted()){attempt=0;void reviews()}
});
// The existing Apps Script is the only source for published reviews.
const reviewDate=new Intl.DateTimeFormat('en-IN',{year:'numeric',month:'short',day:'numeric',timeZone:'Asia/Kolkata'});
const reviewTime=new Intl.DateTimeFormat('en-IN',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'});
function addReviewTime(card,value){
 if(value==null||!String(value).trim())return;
 const raw=String(value).trim();
 const date=new Date(value);
 if(!Number.isFinite(date.getTime()))return;
 const stamp=document.createElement('time');
 const hasTime=/[T ]\d{1,2}:\d{2}/.test(raw)||typeof value==='number';
 stamp.dateTime=hasTime?date.toISOString():raw;
 stamp.textContent=reviewDate.format(date)+(hasTime?' · '+reviewTime.format(date).toUpperCase()+' IST':'');
 card.append(stamp)
}
function renderReviews(){
 const list=$('list'),more=$('more');
 list.textContent=reviewRows.length?'':'No published reviews yet.';
 for(const r of reviewRows.slice(0,showCount)){
  const card=document.createElement('article');
  const rating=Number(r.rating);
  const author=[r.name,r.location].filter(v=>v!=null&&String(v).trim()).join(' · ');
  const parts=[];
  if(Number.isInteger(rating)&&rating>=1&&rating<=5)parts.push(['strong','★'.repeat(rating)+' '+rating+'/5']);
  parts.push(['p',r.text]);
  if(author)parts.push(['small',author]);
  for(const [tag,value] of parts){
   const field=document.createElement(tag);field.textContent=value;card.append(field)
  }
  addReviewTime(card,r.date);list.append(card)
 }
 more.hidden=showCount>=reviewRows.length;
 more.textContent='See more reviews';more.onclick=()=>{showCount+=6;renderReviews()}
}
async function reviews(){
 const ticket=++sequence;
 lastFetch=Date.now();
 try{
  const response=await fetch(GOOGLE_SCRIPT_WEB_APP_URL+'?action=getReviews',{
   cache:'no-store',signal:window.AbortSignal?.timeout?.(18000)
  });
  if(!response.ok)throw Error('Review service unavailable');
  const data=await response.json();
  if(ticket!==sequence)return;
  if(!Array.isArray(data))throw Error('Unexpected review format');
  const rows=data.filter(r=>r&&typeof r==='object'&&String(r.text??'').trim());
  const stamp=r=>Date.parse(r.date)||0;
  rows.sort((a,b)=>stamp(b)-stamp(a));
  if(pendingDate()){
   const idx=rows.findIndex(sameReview);
   if(idx!==-1){
    const [own]=rows.splice(idx,1);rows.unshift(own);
    confirmed=true;rememberReview();candidate=null;submittedAt='';
    try{localStorage.removeItem(pendingKey)}catch{}
    reviewState();
   }
  }
  if(!loaded||JSON.stringify(reviewRows)!==JSON.stringify(rows)){
   loaded=true;reviewRows=rows;renderReviews()
  }
 }catch{
  if(ticket===sequence&&!loaded){
   $('list').textContent='Reviews are temporarily unavailable.';
   $('more').hidden=false;$('more').textContent='Retry';$('more').onclick=()=>reviews()
  }
 }finally{if(ticket===sequence)scheduleCheck()}
}
function checkVisibleReviews(){
 if(document.hidden||Date.now()-lastFetch<30000)return;
 const box=$('reviews').getBoundingClientRect();
 if((pendingDate()&&!confirmed)||(box.top<innerHeight&&box.bottom>0))void reviews()
}
document.addEventListener('visibilitychange',checkVisibleReviews);
window.addEventListener('pageshow',()=>{reviewState();checkVisibleReviews()});
window.addEventListener('online',()=>{if(!loaded||pendingDate())void reviews()});
setInterval(checkVisibleReviews,60000);
reviewState();
if('IntersectionObserver' in window&&!pendingDate()){
 const watchReviews=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   watchReviews.disconnect();
   if(!lastFetch)void reviews()
  }
 },{rootMargin:'850px 0px'});
 watchReviews.observe($('reviews'))
}else void reviews();
