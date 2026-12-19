const input=document.getElementById("text")
const btn=document.getElementById("btn")

btn.addEventListener("click",()=>{
    const text=input.value.trim()
    if(text===""){
        console.log("plz enter your name");
        return;
    }
    console.log(text)
});
