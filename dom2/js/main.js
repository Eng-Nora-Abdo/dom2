var imgsList = Array.from(document.getElementsByClassName('img-item'));
var lightContainer = document.querySelector ('.light-container');
var lightBox = document.querySelector ('.light-box');
var nextBotton = document.getElementById('next');
var prevBotton = document.getElementById('prev');
var closeBotton = document.getElementById('close');
var imgIndex=0;

for(var i=0 ; i<imgsList.length; i++){
    imgsList[i].addEventListener('click', function (e){
        imgIndex=imgsList.indexOf(e.target);

        var imgSrc = e.target.getAttribute('src');
        lightContainer.classList.replace('d-none' , 'd-flex')
        lightBox.style.backgroundImage = `url(${imgSrc})`
    })
}
function closeSlide() {
        lightContainer.classList.replace('d-flex' , 'd-none');
}
closeBotton.addEventListener('click' , closeSlide);


function slide(i){
  imgIndex = imgIndex +i;
  if(imgIndex == -1){
    imgIndex= imgsList.length -1;
  }
   if(imgIndex == imgsList.length){
  imgIndex=0;
  }
  var imgSrc = imgsList[imgIndex].getAttribute('src');
  lightBox.style.backgroundImage = `url(${imgSrc})`
}
// function nextSlide(){
//   imgIndex++;
//   if(imgIndex == imgsList.length){
//     imgIndex=0;
//   }
//   var imgSrc = imgsList[imgIndex].getAttribute('src');
//   lightBox.style.backgroundImage = `url(${imgSrc})`
// }

// function prevSlide(){
//   imgIndex--;
//   if(imgIndex == -1){
//     imgIndex = imgsList.length -1;
//   }
//   var imgSrc = imgsList[imgIndex].getAttribute('src');
//   lightBox.style.backgroundImage = `url(${imgSrc})`
// }

nextBotton.addEventListener('click', function (){
    slide(1);
});
prevBotton.addEventListener('click', function (){
    slide(-1);
});

document.addEventListener('keydown' , function (e){
    if (e.key == 'ArrowRight'){
        slide(1);
    }
    else if (e.key == 'ArrowLeft'){
        slide(-1);
    }
    else if (e.key == ('Escape')){
        closeSlide();
    }
})



