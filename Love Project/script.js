// ❤️ Падающие сердечки

function createHeart(){

    const heart = document.createElement("div");

    const symbols = [
        "💖",
        "🥰",
        "❤️‍🔥",
        "💘"
    ];

    heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (9 + Math.random() * 15) + "px";

    document.body.appendChild(heart);


    setTimeout(() => {
        heart.remove();
    },6000);

}


setInterval(createHeart,350);




// ⭐ Звёзды

const stars = document.getElementById("stars");


for(let i = 0; i < 500; i++){

    const star = document.createElement("div");

    star.classList.add("star");


    star.style.left = Math.random()*100 + "vw";

    star.style.top = Math.random()*100 + "vh";


    const size = Math.random()*1.5 + 0.3;


    star.style.width = size + "px";

    star.style.height = size + "px";


    star.style.animationDuration =
    (2 + Math.random()*5) + "s";


    star.style.animationDelay =
    Math.random()*5 + "s";


    stars.appendChild(star);

}





// 🎁 Кнопка-подарок

const button = document.getElementById("giftButton");

let tries = 0;



const texts = [

    "🥰 Почти...",

    "😜 Не-а!",

    "😂 Еще чуть-чуть!",

    "🥹 Ладно... открывай ❤️"

];



button.addEventListener("mouseenter", function(){

    if(tries < 3){

        button.innerHTML = texts[tries];

        let x, y;

        if(tries === 0){

    // первый побег — вправо
    x = 300;
    y = -200;

}else if(tries === 1){

    // второй побег — вниз и чуть влево
    x = -150;
    y = 80;

}else{

    // третий побег — немного в левый верх
    x = -200;
    y = -160;

}

        button.style.transform = `translate(${x}px, ${y}px)`;

        tries++;

    }else{

        button.innerHTML = texts[3];

        button.style.transform = "translate(0,0)";

    }

});

// 🖱 Нажатие после игры

button.addEventListener("click", function(){


    if(tries >= 3){

       document.getElementById("mainScreen").style.display = "none";

document.getElementById("giftsScreen").style.display = "block";


        // позже здесь сделаем переход
        // на второй экран с таймером


    }


});
// 🎁 Открытие подарка

let openedGifts = 0;

const totalGifts = 8;


function openGift(gift){

    // Если подарок уже открыт —
    // ничего не делаем

    if(gift.classList.contains("open")) return;


    // Открываем подарок

    gift.classList.add("open");


    // Считаем открытые подарки

    openedGifts++;


    // Когда открыты все 8 подарков

    if(openedGifts === totalGifts){

        // Небольшая задержка,
        // чтобы последняя фотография успела появиться

        setTimeout(() => {

            document
            .getElementById("nextButton")
            .classList
            .add("show");

        }, 5000);

    }

}
// ❤️ Переход на третью страницу

const nextButton =
document.getElementById("nextButton");


nextButton.addEventListener("click", function(){

    // Прячем страницу с подарками

    document
    .getElementById("giftsScreen")
    .style.display = "none";


    // Прячем старую кнопку

    document
    .getElementById("nextButton")
    .style.display = "none";


    // Показываем третью страницу

    document
    .getElementById("loveScreen")
    .classList.add("show");


    // Через 2,5 секунды появляется новая кнопка

    setTimeout(() => {

        document
        .getElementById("loveNextButton")
        .classList
        .add("show");

    }, 4000);

});
// // 💌 ПЕРЕХОД НА ЧЕТВЁРТУЮ СТРАНИЦУ

const loveNextButton =
document.getElementById("loveNextButton");


loveNextButton.addEventListener(
"click",
function(){

    // Прячем третью страницу

    document
    .getElementById("loveScreen")
    .classList
    .remove("show");


    // Показываем страницу письма

    document
    .getElementById("letterScreen")
    .classList
    .add("show");

});
// 💌 ОТКРЫТИЕ ПИСЬМА

const letterEnvelope =
document.getElementById(
"letterEnvelope"
);


letterEnvelope.addEventListener(
"click",
function(){

    // Конверт исчезает

    letterEnvelope.style.opacity = "0";

    letterEnvelope.style.transform =
    "scale(.6) rotate(-10deg)";


    setTimeout(() => {

        letterEnvelope.style.display =
        "none";


        // Появляется белый лист

        document
        .getElementById("letterPaper")
        .classList
        .add("show");


        // Запускаем печать

        startLetter();

    }, 600);

});

// ✍️ ПЕЧАТАНИЕ ВСЕГО ПИСЬМА

function startLetter(){

    const heading = "Моему солнышку ☀️";


    const text = `Солнышко моё, мой самый родной, самый любимый, самый невероятный жених 🥹🥹🥹🥹🥹🥹❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 я сейчас сижу и думаю о тебе… и у меня столько всего внутри, что я даже не знаю, как это правильно собрать в слова 😭😭😭😭😭🥹🥹🥹🥹🥹🥹 потому что я безумно сильно тебя люблю… и безумно сильно за тобой скучаю 😭😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥

Я знаю, что сейчас тебе тяжело… ты там один, далеко от всех родных людей… столько всего навалилось, столько нервов, переживаний 😭😭😭😭😭😭 и мне так хочется быть рядом с тобой именно сейчас… не просто писать тебе сообщения, не просто слышать твой голос через телефон и гс… а быть рядом по-настоящему 😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭
Я бы сейчас просто подошла к тебе, крепко-крепко обняла 🥹🥹🥹🥹🥹🤗🤗🤗🤗🤗🤗🤗 и никуда бы не отпускала… я бы прижалась к тебе, поцеловала тебя 😭😭😭😭😭💋💋💋💋💋💋 и сказала бы тебе тихонько: «Любимый мой… я рядом… мы со всем справимся… ты не один» 😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 Мне так хочется забрать у тебя хотя бы часть всех переживаний… чтобы тебе стало легче 😭😭😭😭😭😭 чтобы ты мог просто положить голову мне на плечо, расслабиться и почувствовать, что рядом есть человек, который любит тебя больше всего на свете 🥹🥹🥹🥹🥹🥹🥰🥰🥰🥰🥰🥰 Пожалуйста, помни… даже если между нами сейчас огромное расстояние… ты всё равно не один 😭😭😭😭😭😭 потому что моё сердце всегда рядом с тобой ❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 я думаю о тебе каждый день… переживаю за тебя… хочу поддержать тебя… хочу, чтобы ты чувствовал мою любовь даже через все эти километры 🥹🥹🥹🥹🥹🥹🥹
Ты такой сильный, мой любимый…🥹🥹🥹🥹🥹🥹 я знаю, сколько всего тебе приходится переживать и через столько проходить… но я очень тобой горжусь 😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 я горжусь тобой не за какие-то достижения… а просто за то, какой ты человек 🥹🥹🥹🥹🥹🥹 ты добрый, заботливый, невероятный… ты мой самый родной человек 😭😭😭😭😭😭🥰🥰🥰🥰🥰🥰🥰 И если тебе вдруг станет грустно… если станет тяжело… если захочется всё бросить.. пожалуйста, вспомни обо мне 🥹🥹🥹🥹🥹🥹 вспомни, что где-то есть твоя девочка, которая любит тебя до безумия 😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 которая ждёт, что у тебя все получится… скучает по тебе… мечтает снова оказаться в твоих объятиях 🥹🥹🥹🥹🥹🥹🥹
Я так сильно скучаю по твоему теплу 😭😭😭😭😭😭 по твоим объятиям… по твоим поцелуям… по твоему голосу рядом😭😭😭😭😭😭😭 мне не хватает твоей улыбки, твоих глазок🥹🥹🥹🥹🥹🥹 мне не хватает твоей руки в моей руке 😭😭😭😭😭😭 мне не хватает просто ТЕБЯ… всего тебя 😭😭😭😭😭😭🥰🥰🥰🥰🥰🥰🥰 Иногда мне так хочется просто лечь рядом, обнять тебя крепко 🤗🤗🤗🤗🤗🤗🤗🤗 расцеловать всё твоё лицо 😭😭😭😭😭💋💋💋💋💋💋💋 и сказать тебе: «Я дома… я рядом… теперь тебе не нужно проходить через всё одному» 😭😭😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥
Мы не виделись с 21.09.2025 🥹🥹🥹🥹🥹❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 и за это время я поняла ещё сильнее, насколько ты важен для меня… насколько сильно я хочу быть с тобой… насколько сильно я вижу тебя в своём будущем 😭😭😭😭😭😭 ты не просто мой парень… ты мой любимый человек, мой жених, мой будущий муж 🥹🥹🥹🥹🥹🥹🥰🥰🥰🥰🥰🥰❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥
Я хочу пройти рядом с тобой всё… все счастливые моменты, все сложности, все переживания 😭😭😭😭😭😭 я хочу поддерживать тебя, когда тебе тяжело… радоваться вместе с тобой, когда тебе хорошо… обнимать тебя после тяжёлого дня… готовить тебе что-то вкусное… засыпать рядом и просыпаться рядом 🥹🥹🥹🥹🥹🥹🥰🥰🥰🥰🥰🥰
Я хочу, чтобы однажды расстояние стало просто нашей историей… чем-то, что мы смогли пережить вместе 😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 и чтобы потом мы смотрели друг на друга и говорили: «Мы справились… мы дождались… мы всё выдержали» 🥹🥹🥹🥹🥹🥹🥹
Потому что я верю в нас 😭😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 я верю в тебя… верю в нашу любовь… верю в наше будущее 🥹🥹🥹🥹🥹🥹 и каким бы сложным сейчас ни был этот период, мы обязательно всё переживём 😭😭😭😭😭😭😭 мы будем рядом… по-настоящему… без километров, без экранов, без этих бесконечных «я скучаю» через телефон 😭😭😭😭😭😭
А пока… пожалуйста, знай: ты можешь быть уставшим, грустным, раздражённым… 😭😭😭😭😭😭 я буду слушать тебя, поддерживать, любить и держать тебя за руку даже тогда, когда всё буквально рухнет❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 буду рядом, чтобы вместе с тобой строить прекрасное будущее и невероятные воспоминания 🥹🥹🥹🥹🥹🥹🥹🥹🥹🥹🥹🥹
Ты — мой самый красивый 🥹🥹🥹🥹🥹🥰🥰🥰🥰🥰
мой самый милый 💋💋💋💋💋
мой самый родной 😭😭😭😭😭
мой самый сильный 🥹🥹🥹🥹🥹
мой самый невероятный жених ❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥
ТЫ — МОЁ ВСЁ 😭😭😭😭😭😭😭😭😭😭😭😭
И я хочу, чтобы ты никогда не сомневался в том, насколько сильно я тебя люблю 😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 потому что моя любовь к тебе — она огромная… бесконечная… она живёт во мне каждый день 🥹🥹🥹🥹🥹🥹🥰🥰🥰🥰🥰🥰
Я твоя… а ты мой 🥹🥹🥹🥹🥹🥹❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥 и мы вместе… даже сейчас, даже на расстоянии 😭😭😭😭😭😭
Я очень сильно тебя люблю… ЛЮБЛЮЮЮЮЮЮЮЮЮЮ 😭😭😭😭😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥
ЛЮБЛЮ ТЕБЯ, МОЙ МАЛЬЧИК 🥹🥹🥹🥹🥹🥹🥰🥰🥰🥰🥰🥰🥰❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥
И я всегда рядом… мыслями, сердцем, душой… и совсем скоро — по-настоящему 😭😭😭😭😭😭🤗🤗🤗🤗🤗🤗🤗💋💋💋💋💋💋💋
Мы справимся, любовь моя… обязательно справимся 😭😭😭😭😭😭❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥❤️‍🔥`;


    const headingBox =
    document.getElementById("letterHeading");


    const textBox =
    document.getElementById("letterText");


    // Очищаем лист перед началом

    headingBox.textContent = "";

    textBox.textContent = "";


    let headingIndex = 0;


    // Сначала появляется заголовок

    const headingTimer = setInterval(() => {

        headingBox.textContent +=
        heading[headingIndex];

        headingIndex++;


        if(headingIndex >= heading.length){

            clearInterval(headingTimer);


            // После заголовка начинается письмо

            setTimeout(typeText, 600);

        }

    }, 80);



    // Затем печатается всё письмо

    function typeText(){

        let textIndex = 0;


        const textTimer = setInterval(() => {

            textBox.textContent +=
            text[textIndex];

            textIndex++;


            // Лист плавно прокручивается вниз

            const paper =
            document.getElementById("letterPaper");


            if(

textIndex >=
text.length

){

    clearInterval(
    textTimer
    );


    // Через 1 секунду появляется
    // кнопка перехода к пазлу

    setTimeout(() => {

        document
        .getElementById(
        "puzzleNextButton"
        )
        .classList
        .add("show");

    }, 1000);

}
        }, 10);

    }

}
// 🧩 ПЕРЕХОД НА ПЯТУЮ СТРАНИЦУ

const puzzleNextButton =

document.getElementById(
"puzzleNextButton"
);


puzzleNextButton.addEventListener(

"click",

function(){


    // Прячем страницу письма

    document
    .getElementById(
    "letterScreen"
    )
    .style.display = "none";


    // Показываем страницу пазла

    document
    .getElementById(
    "puzzleScreen"
    )
    .classList
    .add("show");


});


// ❤️ ПЕРЕХОД НА ШЕСТУЮ СТРАНИЦУ

const timerNextButton =
document.getElementById(
"timerNextButton"
);

timerNextButton.addEventListener(
"click",
function(){

    // Убираем пятую страницу с пазлом

    document
    .getElementById("puzzleScreen")
    .classList
    .remove("show");


    // Показываем шестую страницу с таймером

    document
    .getElementById("timerScreen")
    .classList
    .add("show");


    // Запускаем таймер

    updateLoveTimer();


    setInterval(
        updateLoveTimer,
        1000
    );

});
// ⏳ ЖИВОЙ ТАЙМЕР ЛЮБВИ

function updateLoveTimer(){


    // Начало ваших отношений:
    // 8 июля 2025 года, 00:00

    const startDate =

    new Date(

        2025,

        6,

        8,

        0,

        0,

        0

    );


    const now =

    new Date();


    // Считаем годы

    let years =

    now.getFullYear()

    -

    startDate.getFullYear();


    // Дата после добавления лет

    let anniversary =

    new Date(

        startDate

    );


    anniversary.setFullYear(

        startDate.getFullYear()

        +

        years

    );


    // Если годовщина ещё не наступила

    if(

        anniversary > now

    ){

        years--;


        anniversary.setFullYear(

            anniversary.getFullYear()

            -

            1

        );

    }


    // Считаем месяцы

    let months =

    now.getMonth()

    -

    anniversary.getMonth();


    if(

        months < 0

    ){

        months += 12;

    }


    let monthDate =

    new Date(

        anniversary

    );


    monthDate.setMonth(

        anniversary.getMonth()

        +

        months

    );


    // Если получилось больше текущей даты

    if(

        monthDate > now

    ){

        months--;


        monthDate.setMonth(

            monthDate.getMonth()

            -

            1

        );

    }


    // Остаток времени

    const difference =

    now

    -

    monthDate;


    const totalSeconds =

    Math.floor(

        difference

        /

        1000

    );


    const days =

    Math.floor(

        totalSeconds

        /

        86400

    );


    const hours =

    Math.floor(

        (

            totalSeconds

            %

            86400

        )

        /

        3600

    );


    const minutes =

    Math.floor(

        (

            totalSeconds

            %

            3600

        )

        /

        60

    );


    const seconds =

    totalSeconds

    %

    60;


    // Выводим время на страницу

    document
    .getElementById(
    "years"
    )
    .textContent =

    years;


    document
    .getElementById(
    "months"
    )
    .textContent =

    months;


    document
    .getElementById(
    "days"
    )
    .textContent =

    days;


    document
    .getElementById(
    "hours"
    )
    .textContent =

    hours;


    document
    .getElementById(
    "minutes"
    )
    .textContent =

    minutes;


    document
    .getElementById(
    "seconds"
    )
    .textContent =

    seconds;

}
// ⭐ ПЕРЕХОД НА СЕДЬМУЮ СТРАНИЦУ

const starPhotoNextButton =
document.getElementById(
"starPhotoNextButton"
);


starPhotoNextButton.addEventListener(
"click",
function(){

    // Прячем страницу с таймером

    document
    .getElementById(
    "timerScreen"
    )
    .classList
    .remove("show");


    // Показываем страницу
    // с фотографией из звёзд

    document
    .getElementById(
    "starPhotoScreen"
    )
    .classList
    .add("show");

    drawStarPhoto();

});
// ⭐ МНОГО ТОЧЕК + ПЛАВНОЕ МЕРЦАНИЕ БЕЗ ЛАГОВ

let starPhotoAnimation = null;

if (starPhotoAnimation) {

    cancelAnimationFrame(
        starPhotoAnimation
    );

    starPhotoAnimation = null;

}

// ⭐ МНОГО ТОЧЕК НА ФОТО
// ⭐ РУКИ И КОЛЬЦО ВИДНЫ ЧЁТЧЕ
// ⭐ ТОЧКИ ПЛАВНО ПЕРЕЛИВАЮТСЯ
// ⭐ АНИМАЦИЯ НЕ ДОЛЖНА СИЛЬНО ЛАГАТЬ

function drawStarPhoto() {


    const canvas =

    document.getElementById(

        "starPhotoCanvas"

    );


    if (!canvas) {

        return;

    }


    const ctx =

    canvas.getContext(

        "2d"

    );


    // Размер внутреннего холста

    const canvasWidth =

    900;


    const canvasHeight =

    560;


    canvas.width =

    canvasWidth;


    canvas.height =

    canvasHeight;


    // Загружаем фото

    const image =

    new Image();


    image.src =

    "photos/stars-photo.jpg";


    image.onload = function () {


        // Маленькая копия фото

        const smallCanvas =

        document.createElement(

            "canvas"

        );


        const smallCtx =

        smallCanvas.getContext(

            "2d",

            {

                willReadFrequently:

                true

            }

        );


        /*
        МНОГО ТОЧЕК.

        190 × 118 = больше 22 000
        возможных точек.

        Но не все будут рисоваться,
        поэтому страница не должна
        зависать.
        */

        const sampleWidth =

        190;


        const sampleHeight =

        150;


        smallCanvas.width =

        sampleWidth;


        smallCanvas.height =

        sampleHeight;


        // Рисуем фото

        smallCtx.drawImage(

            image,

            0,

            0,

            sampleWidth,

            sampleHeight

        );


        const imageData =

        smallCtx.getImageData(

            0,

            0,

            sampleWidth,

            sampleHeight

        );


        const pixels =

        imageData.data;


        const photoStars = [];


        const stepX =

        canvasWidth /

        sampleWidth;


        const stepY =

        canvasHeight /

        sampleHeight;


        // Создаём точки

        for (

            let y = 0;

            y < sampleHeight;

            y++

        ) {


            for (

                let x = 0;

                x < sampleWidth;

                x++

            ) {


                const index =

                (

                    y *

                    sampleWidth

                    +

                    x

                )

                *

                4;


                const red =

                pixels[index];


                const green =

                pixels[

                    index + 1

                ];


                const blue =

                pixels[

                    index + 2

                ];


                const brightness =

                (

                    red

                    +

                    green

                    +

                    blue

                )

                /

                3;


                /*
                Меньше порог.

                Поэтому появляются
                детали рук,
                пальцев и кольца.
                */

                if (

                    brightness < 25

                ) {

                    continue;

                }


                /*
                Почти не пропускаем
                точки.

                Фото будет плотнее.
                */

                if (

                    Math.random()

                    <

                    0.025

                ) {

                    continue;

                }


                photoStars.push({

                    x:

                    x *

                    stepX

                    +

                    stepX / 2,


                    y:

                    y *

                    stepY

                    +

                    stepY / 2,


                    red:

                    red,


                    green:

                    green,


                    blue:

                    blue,


                    brightness:

                    brightness,


                    phase:

                    Math.random()

                    *

                    Math.PI

                    *

                    2

                });

            }

        }


        let time = 0;


        function animateStars() {


            // Тёмный фон

            ctx.fillStyle =

            "#060611";


            ctx.fillRect(

                0,

                0,

                canvasWidth,

                canvasHeight

            );


            /*
            Рисуем точки.

            Без большого свечения
            у каждой точки,
            чтобы сайт не лагал.
            */

            for (

                let i = 0;

                i < photoStars.length;

                i++

            ) {


                const star =

                photoStars[i];


                // Плавное переливание

                const wave =

                (

                    Math.sin(

                        time

                        *

                        0.045

                        +

                        star.phase

                    )

                    +

                    1

                )

                /

                2;


                const alpha =

0.75

+

wave

*

0.25;


                // Чем ярче пиксель,
                // тем заметнее точка

                const size =

0.8

+

(

    star.brightness

    /

    255

)

*

1.6

+

wave

*

0.45;


                ctx.fillStyle =

                `rgba(

                    ${star.red},

                    ${star.green},

                    ${star.blue},

                    ${alpha}

                )`;


                ctx.beginPath();


                ctx.arc(

                    star.x,

                    star.y,

                    size,

                    0,

                    Math.PI * 2

                );


                ctx.fill();

            }


            /*
            Небольшое общее сияние.

            Оно намного легче,
            чем свечение у каждой
            отдельной точки.
            */

            const glow =

            ctx.createRadialGradient(

                canvasWidth / 2,

                canvasHeight / 2,

                50,

                canvasWidth / 2,

                canvasHeight / 2,

                canvasWidth * 0.7

            );


            glow.addColorStop(

                0,

                "rgba(145, 90, 255, 0.05)"

            );


            glow.addColorStop(

                1,

                "rgba(0, 0, 0, 0)"

            );


            ctx.fillStyle =

            glow;


            ctx.fillRect(

                0,

                0,

                canvasWidth,

                canvasHeight

            );


            time++;

starPhotoAnimation =
requestAnimationFrame(
    animateStars
);

        }


        animateStars();

    };


    image.onerror = function () {


        console.log(

            "Фото не найдено: photos/stars-photo.jpg"

        );

    };

}
// ❤️ ПЕРЕХОД НА ПОСЛЕДНЮЮ СТРАНИЦУ

const finalLoveButton =

document.getElementById(

"finalLoveButton"

);


finalLoveButton.addEventListener(

"click",

function(){


    // Прячем страницу
    // с фотографией из точек

    document
    .getElementById(

    "starPhotoScreen"

    )
    .classList
    .remove(

    "show"

    );


    // Показываем огромное
    // слово ЛЮБЛЮ

    document
    .getElementById(

    "loveFinalScreen"

    )
    .classList
    .add(

    "show"

    );
    setTimeout(

        function(){

            document
            .getElementById(

                "restartButton"

            )
            .style.display =

            "block";

        },

        7000

    );

});
// 🎶 Музыка на повторе

const backgroundMusic =

document.getElementById(

    "backgroundMusic"

);


// Музыка будет играть снова
// после окончания

backgroundMusic.loop = true;


// Начинаем музыку
// после первого нажатия
// на сайте

document.addEventListener(

    "click",

    function startMusic(){

        backgroundMusic

        .play()

        .catch(

            function(error){

                console.log(

                    "Музыка пока не запустилась"

                );

            }

        );


        // Этот обработчик
        // больше не нужен

        document.removeEventListener(

            "click",

            startMusic

        );

    }

);
/* 🔄 ВЕРНУТЬСЯ В НАЧАЛО */

const restartButton =
document.getElementById(
    "restartButton"
);


restartButton.addEventListener(
    "click",
    function(){

        location.reload();

    }
);
