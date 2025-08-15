
        let input=document.querySelector(".input")
        let button=document.querySelectorAll(".btn")
        let clear=document.querySelector(".btn-clear")
        let equal=document.querySelector(".btn-equal")
        let on=document.querySelector(".btn-on")
        let off=document.querySelector(".btn-off")
        let xx=document.querySelector(".del")
        
        resultshow=false
        button.forEach(button=>{
            button.addEventListener("click",()=>{
                if(resultshow){
                    input.value = " ";
                    resultshow=false
                }
                input.value += button.innerText
            })

        })
            
            equal.addEventListener("click", () => {
                try {
                    input.value = eval(input.value);
                    resultshow=true
                } catch {
                    input.value = "Error";
                }
                resultshow=true
                
            });
            
            xx.addEventListener("click",()=>{
                input.value=input.value.slice(0,-1)
            })            
            

            
            clear.addEventListener("click",()=>{
                input.value=""
            })


            off.addEventListener("click", () => {
                input.value = "";
                input.disabled= true;
               
                button.forEach(btn => btn.style.pointerEvents = "none");
                equal.style.pointerEvents= "none";
                clear.style.pointerEvents= "none";
                xx.style.pointerEvents= "none";
            });

            on.addEventListener("click", () => {
                input.disabled= false;
                button.forEach(btn => btn.style.pointerEvents = "auto");
                equal.style.pointerEvents= "auto";
                clear.style.pointerEvents= "auto";
                xx.style.pointerEvents="auto"
            });