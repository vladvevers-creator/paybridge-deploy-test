const add=document.querySelector('#inc');
const price=Number(document.querySelector('main').dataset.price);
let count=0;
const render=()=>document.querySelector('#sum').textContent=count*price+' USD';
add.onclick=()=>{count+=Number(add.dataset.step);render()};
document.querySelector('#reset').onclick=()=>{count=0;render()};
