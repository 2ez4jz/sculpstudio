(function(){
'use strict';
var root=document.getElementById('sculp-site');if(!root)return;
function applyBookPrefill(params){
  if(!params||!root.querySelector('#sculp-form'))return;
  var service=params.get('service');
  if(service){
    var select=root.querySelector('#sculp-form [name="service"]');
    if(select){
      Array.from(select.options).forEach(function(opt){
        if(opt.text===service||opt.value===service)select.value=opt.value||opt.text;
      });
    }
  }
}

var params=new URLSearchParams(location.search);
applyBookPrefill(params);
var sectionId=params.get('section');
var section=sectionId ? document.getElementById(sectionId) : root.querySelector('.artist-work-section');
if(section)requestAnimationFrame(function(){section.scrollIntoView({block:'start'});});
var sentTitle=document.getElementById('enquiry-sent-title');
if(sentTitle)sentTitle.focus({preventScroll:true});

root.querySelector('.mobile-toggle').addEventListener('click',function(){
  var menu=root.querySelector('.nav'),open=menu.classList.toggle('open');
  this.setAttribute('aria-expanded',String(open));
});

var artistTopButton=root.querySelector('.artist-top-button');
if(artistTopButton)artistTopButton.addEventListener('click',function(){
  var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
});

var mast=root.querySelector('.mast');
function updateMast(){if(mast)mast.classList.toggle('scrolled',window.scrollY>28)}
window.addEventListener('scroll',updateMast,{passive:true});updateMast();

var conciergeData={
  wedding:{label:'Recommended · Bridal',title:'Start with SCULP Bridal.',copy:'Wedding-day styling, wedding trial, bridal-party services, and follow-up services are all planned from one place.',primary:'Explore Bridal',href:'/bridal/?section=bridal-services',secondary:'Enquire with Bridal pre-selected →',secondaryHref:'/book/?service=Bridal'},
  event:{label:'Recommended · Event Styling',title:'Start with Event Styling.',copy:'For celebrations, dinners, graduations, wedding-guest beauty, and other moments where you want to feel polished and camera-ready.',primary:'Explore Event Styling',href:'/occasions/?section=occasion-event',secondary:'Enquire with Event Styling pre-selected →',secondaryHref:'/book/?service=Event%20Styling'},
  camera:{label:'Recommended · Image-making',title:'Start with the brief.',copy:'Portraits, photoshoots, campaigns, and branded content can require different levels of support. Explore the image-making services, then send us the brief.',primary:'Explore Image-making',href:'/occasions/?section=occasion-camera',secondary:'Start an enquiry →',secondaryHref:'/book/'},
  learn:{label:'Recommended · Education',title:'Start with how you want to learn.',copy:'Choose a private 1-on-1 lesson for your own routine, or a group class for friends, events, or brand-led sessions.',primary:'Explore Education',href:'/occasions/?section=occasion-education',secondary:'Enquire about a lesson →',secondaryHref:'/book/?service=1-on-1%20Styling%20Lesson'}
};

root.querySelectorAll('.concierge-option').forEach(function(btn){
  btn.addEventListener('click',function(){
    var key=this.dataset.concierge,data=conciergeData[key];if(!data)return;
    root.querySelectorAll('.concierge-option').forEach(function(b){b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
    root.querySelector('#concierge-label').textContent=data.label;
    root.querySelector('#concierge-title').textContent=data.title;
    root.querySelector('#concierge-copy').textContent=data.copy;
    var primary=root.querySelector('#concierge-primary'),secondary=root.querySelector('#concierge-secondary');
    primary.textContent=data.primary;primary.setAttribute('href',data.href);
    secondary.textContent=data.secondary;secondary.setAttribute('href',data.secondaryHref);
  });
});

var form=root.querySelector('#sculp-form');
if(form){
  var dateField=form.querySelector('input[name="date"]');
  if(dateField){
    var setDateFloor=function(){
      var d=new Date(), local=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
      dateField.min=local;
    };
    setDateFloor();
  }
}

async function saveSculpyEnquiry(payload){
  var response=await fetch('https://lztzzdhqghwubygpzcbq.supabase.co/functions/v1/sculp-enquiry',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),
    signal:AbortSignal.timeout(15000)
  });
  if(!response.ok)throw new Error('database');
}
async function sendEnquiryEmail(payload){
  var response=await fetch('https://formsubmit.co/ajax/sculpstudio.ca@gmail.com',{
    method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},
    body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)
  });
  var result=await response.json();
  if(!response.ok||(result.success!==true&&result.success!=='true'))throw new Error('email');
}

var enquiryAttempt;
if(form)form.addEventListener('submit',async function(event){
  event.preventDefault();
  if(this.dataset.sending==='true'||!this.reportValidity())return;
  var data=new FormData(this);
  if(data.get('_honey'))return;
  var button=this.querySelector('button[type="submit"]'),error=root.querySelector('#enquiry-error');
  data.set('_subject','SCULP enquiry — '+data.get('service')+' — '+(data.get('date')||'Date to be confirmed'));
  var campaign=window.sculpCampaign || {tags:{},referrer:document.referrer || ''};
  var emailPayload={...Object.fromEntries(data.entries()),...campaign.tags};
  var submissionKey=JSON.stringify(emailPayload);
  if(!enquiryAttempt||enquiryAttempt.key!==submissionKey){
    enquiryAttempt={key:submissionKey,id:crypto.randomUUID(),saved:false,emailed:false};
  }
  var attempt=enquiryAttempt;
  var leadPayload={...emailPayload,submission_id:attempt.id,referrer:campaign.referrer};
  error.hidden=true;this.dataset.sending='true';button.disabled=true;button.textContent='Sending…';this.setAttribute('aria-busy','true');
  try{
    // Start both requests independently and remember which one succeeded for a retry.
    await Promise.allSettled([
      attempt.saved||saveSculpyEnquiry(leadPayload).then(function(){attempt.saved=true;}),
      attempt.emailed||sendEnquiryEmail(emailPayload).then(function(){attempt.emailed=true;})
    ]);
    if(attempt.saved&&attempt.emailed){
      this.reset();enquiryAttempt=undefined;
      window.location.assign('/enquiry-sent/');
      return;
    }
    error.textContent=attempt.saved
      ?'Your enquiry was saved. We could not confirm the email notification. You can retry the notification below.'
      :attempt.emailed
        ?'The email notification was accepted. We could not confirm that your enquiry was saved in our system. You can retry saving it below.'
        :'We could not confirm receipt. Your details are still here. Please try again or email us directly.';
    error.hidden=false;error.scrollIntoView({behavior:'smooth',block:'center'});
  }finally{
    this.dataset.sending='false';button.disabled=false;button.textContent='Send enquiry →';this.removeAttribute('aria-busy');
  }
});
})();
