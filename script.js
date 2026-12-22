// let ques = document.querySelector(".ques");
// let ans = document.querySelector(".answer");
// let ques_span = document.querySelector(".span")

// ques.addEventListener("click", function(){
//     ans.classList.toggle("show")
//     ques_span.classList.toggle("span_show")
// })

let main_text = document.querySelectorAll(".main-text");


// main_text.addeventlistener("click",function(){
//     foreach(){}
// })


main_text.forEach(function(selector){
let ques = selector.querySelector(".ques");
let ans = selector.querySelector(".answer");
let ques_span = selector.querySelector(".span");

ques.addEventListener("click",function(){
     ans.classList.toggle("show")
      ques_span.classList.toggle("span_show")

})

})