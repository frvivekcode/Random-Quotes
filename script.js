let body=document.querySelector('body')
let btn=document.querySelector('button')
let wp=document.querySelector('#wp')
btn.addEventListener( 'click',function(){
    
    var x= Math.random()*101 
    var y= Math.random()*101 
    var clr1= Math.floor(Math.random()*256) 
    var clr2= Math.floor(Math.random()*256) 
    var clr3= Math.floor(Math.random()*256) 
     
     
    var h1=document.createElement('h1')
    let quotes =[
        "Success takes time, but every small step counts.",
"Don’t stop when you're tired. Stop when you're done.",

"Your future is created by what you do today, not tomorrow.",

"If you can dream it, you can achieve it.",

"Winners are not people who never fail, but people who never quit.",

"Discipline beats motivation—every single time.",

"A little progress each day adds up to big results.",

"Hard times create strong people.",

"You are not behind. You are building yourself.",

"Believe in yourself like you expect others to."
    ];
    let idx=Math.floor(Math.random()*quotes.length);
    h1.innerHTML=quotes[idx];
    h1.style.position='absolute'
    h1.style.left=x+'%'
    h1.style.top=y+'%'
    console.log(h1);
    let size=Math.random()*(40-10+1)+10;
    h1.style.fontSize=size+'px'
    // h1.style.color=`rgb(${clr1},${clr2},${clr3})`
    h1.style.color= 'black'
    body.appendChild(h1)
})



wp.addEventListener('click', function(){
    let all = document.querySelectorAll("h1");
      

    all.forEach( function(h){
        h.remove();
    })
});

