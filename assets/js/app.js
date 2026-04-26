const selectWatch =document.getElementById("selectWatch"); 

const cl = console.log;



function onSelectedWatch(eve){ 
       cl(eve.target.value);

 let selectedWatch = eve.target.value ; 
 
 const allDivs =[...document.querySelectorAll('.all')] ;

  allDivs.forEach((div)=>{ 
       div.classList.add('d-none');
  }) 
 
    let selectWatch =[...document.querySelectorAll('.'+ selectedWatch)]; //took a variable and selected in querySelectorAll 
  selectWatch.forEach((d)=>d.classList.remove('d-none'));


}








selectWatch.addEventListener('change',onSelectedWatch);