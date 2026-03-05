let scrollTop = document.getElementById('scroll-top');
scrollTop.addEventListener('click', (e) => {
    window.scroll({
        top:0,
        behaviour: 'smooth'
    })
});

document.addEventListener('scroll', alterarScroll);
function alterarScroll(){
    if(window.scrollY > 100){
        scrollTop.classList.remove('d-none');
    }
    else{
        scrollTop.classList.add('d-none');
    }
}