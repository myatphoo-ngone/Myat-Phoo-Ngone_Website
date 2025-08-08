/* @charset "UTF-8"; */
const mobilenav = document.getElementById('mobile-nav');
const mobilenavBtn = document.getElementById('mobile-nav-btn');

if(!mobilenav.style.display){
  mobilenav.style.display = 'none'
}

console.log(mobilenavBtn)
mobilenavBtn.addEventListener('click',()=>{
    if(mobilenav.style.display === 'none'){
        mobilenav.style.display = 'block'
    }else{
        mobilenav.style.display = 'none'
    }
})

window.addEventListener('resize',()=>{
    if(window.innerWidth > 1023){
        mobilenav.style.display = 'none'
        mobilenavBtn.style.display = 'none'
    }else{
        mobilenavBtn.style.display = 'block'
    }
})