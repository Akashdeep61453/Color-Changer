// generate a random color
const randomColor = function(){
    const hex = "0123456789ABCDEF"
    let color = '#'
    for(let i=0; i<6; i++){     // there are exactly 6 characters
        color += hex[Math.floor(Math.random()*16)]
    }
    return color;
    };


    let intervalId;
    const startChangingColor = function(){
        if(intervalId)return; // prevents multiple clicks  Saves memory and time

        intervalId = setInterval(() =>{
             document.body.style.backgroundColor = randomColor()
        },1000);

        // function changeBgColor(){
        // document.body.style.backgroundColor = randomColor() //  () (imp)
        // }
    };
    const stopChangingColor = function(){
        clearInterval(intervalId);
        intervalId = null; // its value gets derefrenced
    };

    document.querySelector('#start').addEventListener
    ('click',startChangingColor);

    document.querySelector('#stop').addEventListener
    ('click',stopChangingColor);

