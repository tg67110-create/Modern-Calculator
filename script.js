const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if(value === "AC"){
            display.value = "";
            return;
        }

        if(value === "DEL"){
            display.value = display.value.slice(0,-1);
            return;
        }

        if(value === "="){

            try{

                display.value = eval(display.value);

            }

            catch{

                display.value = "Error";

            }

            return;
        }

        if(value === "%"){

            display.value = Number(display.value)/100;

            return;

        }

        display.value += value;

    });

});

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    if((key>='0' && key<='9') || ['+','-','*','/','.'].includes(key)){

        display.value += key;

    }

    else if(key==="Backspace"){

        display.value = display.value.slice(0,-1);

    }

    else if(key==="Escape"){

        display.value = "";

    }

    else if(key==="Enter"){

        try{

            display.value = eval(display.value);

        }

        catch{

            display.value = "Error";

        }

    }

});