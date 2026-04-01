const imgcontainerEl = document.querySelector(".img-container");

const btnEl = document.querySelector(".btn");

btnEl.addEventListener("click" , () => {
  
  addNewImages();
});

function addNewImages() {
    let imgNumber = 17;
for(let i = 0; i <= imgNumber; i++){
    const newImgs = document.createElement("img")
    newImgs.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 2000)} `

    imgcontainerEl.appendChild(newImgs);
}

}

  
