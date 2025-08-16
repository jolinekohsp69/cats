function handleSubmit(e){
  e.preventDefault();
  alert("Thanks! We'll be in touch soon.");
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const el=document.querySelector(a.getAttribute('href'));
    if(el){e.preventDefault(); el.scrollIntoView({behavior:'smooth'});}
  });
});

document.getElementById('year').textContent=new Date().getFullYear();
