// html se elements pkd lo
let img = document.getElementById("randomImg")
let prevBtn = document.getElementById("prev")
let nextBtn = document.getElementById("next")

// random images ki history store hogi
let history=[]
let currentIndex=-1;

// random image load krne ka function
function loadRandomImage(){
    let url="https://picsum.photos/300/200?random=" + Math.random();

    history.push(url)
    currentIndex++;

    img.src=url;
}

// Next button logic (new random image)
nextBtn.addEventListener("click", function(){
    loadRandomImage();
})

// Previous button logic (purani random image)
prevBtn.addEventListener("click", function(){
    if(currentIndex>0){
        currentIndex--;
        img.src=history[currentIndex];
    }
})

// Page load hote hi first image
loadRandomImage()