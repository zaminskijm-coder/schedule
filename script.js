"use strict";


 const x = [-5,-4,-3,-2,-1,0,1,2,3,4,5];
const y = [];
for (let el of x ){
    // let y = el ** 2;
    // console.log(`x = ${el}, y = ${y}`);
    y.push(el**2);
}
const a = document.querySelector('#a');
const chart = document.querySelector('#chart');

new Chart(chart,{
    type: 'line',
    data:{
        labels: x,
         datasets: [{
            label:'Garbuz',
            data: y,
         }]

    },

})