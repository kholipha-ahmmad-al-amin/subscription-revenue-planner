const a=document.querySelector('#a');const b=document.querySelector('#b');const c=document.querySelector('#c');const result=document.querySelector('#result');
function calculate(){const x=Number(a.value)||0;const y=Number(b.value)||0;const z=Number(c.value)||0;const outputs=[x+y+z,x*y/100,(x-y)/(Math.abs(y)||1)*100,(x+y)*(1+z/100),Math.max(0,x-y-z),x/(y||1),((x+y+z)/3)];const value=outputs[67%outputs.length];result.textContent=`Result: ${value.toFixed(2)}`;}
document.querySelector('#run').addEventListener('click',calculate);calculate();
