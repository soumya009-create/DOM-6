function loader(){
    var load=document.querySelector(".load")
var button=document.querySelector("button")
var percentage=document.querySelector(".bottom h1")

button.addEventListener("click",()=>{
 button.textContent=`Downloading`
 percentage.style.display=`block`
 var grow=0
 let id=setInterval(function(){
    let score=Math.floor(Math.random()*20)
    grow+=score
    if(grow>=100){
        percentage.textContent=`100%`
    load.style.width=`100%`
    button.textContent=`downloaded`
    clearInterval(id)
    }else{
        percentage.textContent=`${grow}%`
    load.style.width=`${grow}%`
    }
    
 },500)
})
}
loader()