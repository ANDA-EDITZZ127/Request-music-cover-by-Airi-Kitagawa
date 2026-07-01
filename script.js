emailjs.init(
"mhNeDAUHh_CPF75rt"
);

const form =
document.getElementById(
"requestForm"
);

const popup =
document.getElementById(
"successPopup"
);

const popupImage =
document.getElementById(
"popupImage"
);

const popupSong =
document.querySelector(
".popupSong"
);

const popupBand =
document.querySelector(
".popupBand"
);

const musicButton =
document.getElementById(
"musicButton"
);

const bgm =
document.getElementById(
"bgm"
);

const sendSound =
document.getElementById(
"sendSound"
);

const playlist = [

{
    file:
    "music1.mp3",

    title:
    "If I Could Be A Constellation",

    band:
    "Kessoku Band",

    image:
    "kessoku.png"
},

{
    file:
    "music2.mp3",

    title:
    "Time Left",

    band:
    "ZUTOMAYO",

    image:
    "zutomayo.png"
},

{
    file:
    "music3.mp3",

    title:
    "Void",

    band:
    "Diamond Dust",

    image:
    "diamond_dust.png"
}

];

let currentSong = 0;

let isPlaying = false;

bgm.src =
playlist[currentSong]
.file;

document.addEventListener(
"contextmenu",
e => e.preventDefault()
);

musicButton.addEventListener(
"click",

async()=>{

    if(
        !isPlaying
    ){

        try{

            await bgm.play();

            isPlaying =
                true;

            musicButton.innerHTML =
                "Music OFF";

        }

        catch(error){

            console.log(
                error
            );

        }

    }

    else{

        bgm.pause();

        isPlaying =
            false;

        musicButton.innerHTML =
            "Music ON";

    }

}

);

bgm.addEventListener(

"ended",

()=>{

    currentSong++;

    if(
        currentSong >=
        playlist.length
    ){

        currentSong = 0;

    }

    bgm.src =
        playlist[
            currentSong
        ].file;

    if(
        isPlaying
    ){

        bgm.play();

    }

}

);

form.addEventListener(

"submit",

function(e){

    e.preventDefault();

    const templateParams = {

        from_name:
        document
        .getElementById(
            "from_name"
        ).value,

        from_email:
        document
        .getElementById(
            "from_email"
        ).value,

        song_name:
        document
        .getElementById(
            "song_name"
        ).value,

        message:
        document
        .getElementById(
            "message"
        ).value

    };

    emailjs.send(

        "service_0s19fjk",

        "template_7a6i0wx",

        templateParams

    )

    .then(

        ()=>{

            popupImage.src =
                playlist[
                    currentSong
                ].image;

            popupSong.innerHTML =
                playlist[
                    currentSong
                ].title;

            popupBand.innerHTML =
                playlist[
                    currentSong
                ].band;

            if(
                navigator.vibrate
            ){

                navigator.vibrate(
                    150
                );

            }

            sendSound.currentTime =
                0;

            sendSound.play();

            popup.classList.add(
                "show"
            );

            form.reset();

            setTimeout(

                ()=>{

                    popup
                    .classList
                    .remove(
                        "show"
                    );

                },

                3200

            );

        }

    )

    .catch(

        error=>{

            console.log(
                error
            );

            alert(
                "Failed to send request."
            );

        }

    );

}

);