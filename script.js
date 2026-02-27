const img = document.getElementById("img1");
const caption = document.getElementById("p1");
const end = document.getElementById("div");
x = 1
document.getElementById("bt").addEventListener("click",function(){ 
    x++
    if (x === 2){
        img.src = "image/forist2.jpg"
        caption.textContent = "you continue walking foward as the sun rises iluminating the path ahead "
    }
    if (x === 3){
        img.src = "image/forist3.jpg"
        caption.textContent = "after a while the sun goes away and you are left alone with nothing but time what to do whith such time you might ask  "
    }
    if (x === 4){
        end.style.display = "block"
    }
})
