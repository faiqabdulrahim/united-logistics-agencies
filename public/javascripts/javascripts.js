// simple nav toggle
document.addEventListener('click', function(e){
  if(e.target.matches('.nav-toggle')){
    document.querySelector('.main-nav').classList.toggle('open');
  }
});
