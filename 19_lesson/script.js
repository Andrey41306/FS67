  const div1 = document.getElementById("div1");
  const button = document.querySelector("#button"); 
  const h1 = document.querySelectorAll("h1")
console.log(div1);
console.log(button);
for (const ithem of h1){
    console.log(ithem.textContent);
}

// console.log(window.document === document);
// console.log(window.navigator.language)
// console.log(window.screen.width) 
// window.navigator.geolocation.getCurrentPosition(
//     function(position){
//         console.log(position.coords.latitude);
//         console.log(position.coords.longitude);
//     },function(err){
//         console.log(err);
//     }
// )
