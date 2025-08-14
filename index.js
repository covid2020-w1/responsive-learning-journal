function openSidePanel(){
    document.querySelector(".side-panel").style.display = "flex";
}

function closeSidePanel(){
        document.querySelector(".side-panel").style.display = "none";
        console.log('success');
}

// document.addEventListener("click", (e)=>{
//     if(e.target.id !== "side-panel"){
//     document.querySelector(".side-panel").style.display = "none";   
//     }
//     console.log("click!")
// })

console.log("hello")