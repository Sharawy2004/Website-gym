/*=============== MENU ===============*/

let list = document.querySelector(".list");
let open_menu = document.querySelector(".open_menu");
let close_menu = document.querySelector(".close_menu");

/* Menu show */

open_menu.addEventListener(`click` , ()=>{
    list.classList.add(`active`);
})

/* Menu hidden */

close_menu.addEventListener(`click` , ()=>{
    list.classList.remove(`active`);
})

/*=============== CHANGE BACKGROUND HEADER ===============*/


/*=============== REMOVE MENU MOBILE ===============*/

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

let sections = document.querySelectorAll(`section[id]`);

function scrollActive(){
    let scrollY = window.pageYOffset;

    sections.forEach((current) =>{
        let sectionHeight = current.offsetHeight;
        let sectionTop = current.offsetTop;
        let sectionId = current.getAttribute(`id`);
        let sectionClass = document.querySelector(`.nav_menu a[href= ` + sectionId +  `]`);

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            sectionClass.classList.add("active-link");
        }
    });
};

window.addEventListener(`scroll` , scrollActive);

/*=============== SHOW SCROLL UP ===============*/

let scrollUp = () =>{
    let scorollup = document.querySelector(".scorollup");

    this.scrollY >= 350 ? scorollup.classList.add(`show_scroll`)
    : scorollup.classList.remove(`show_scroll`);
};

window.addEventListener(`scroll` , scrollUp);

/*=============== SCROLL REVEAL ANIMATION ===============*/

let sr = ScrollReveal({
    origin: `top`,
    distance: `60px`,
    duration: 2500,
    delay:400,
});

sr.reveal(`.home_text , .footer-content , .foo`);
sr.reveal(`.home-img` , {delay:700 , origin:`bottom`});
sr.reveal(`.logos_img, .all_boxs , .pricing_card` , {interval:100})
sr.reveal(`.choose_timing , .calculate_content` ,{origin:`left`})
sr.reveal(`.img_text` ,{origin:`left`})
sr.reveal(`.choose_text , .cal_img` ,{origin:`right`})
/*=============== CALCULATE BMI ===============*/

let cal_form = document.querySelector(".cal_form");
let cal_hig = document.querySelector(".cal_hig");
let cal_wih = document.querySelector(".cal_wih");
let cal_message = document.querySelector(".cal_message");


let calculatrBm = (e) => {
    e.preventDefault();

    if(cal_hig.value === `` || cal_wih === ''){
        cal_message.style.color=`red`;
        cal_message.textContent= `Fill in the Height and Weight 👨‍💻`;

        setTimeout(()=>{
            cal_message.textContent=``;
        },3000);

    }else{
        let cm = cal_hig.value / 100;
        let kg = cal_wih.value ;
        let bmi = Math.floor(kg / (cm * cm));

        if(bmi < 18.5){
            cal_message.style.color=`orange`;
            cal_message.textContent=`Your BMI is ${bmi}- and you are skinny 😔`;
        }else if(bmi < 25){
            cal_message.style.color=`orange`;
            cal_message.textContent=`Your BMI is ${bmi}- and you are healthy 👌`;
        }else{
            cal_message.style.color=`orange`;
            cal_message.textContent=`Your BMI is ${bmi}- and you are overweight 😔`;
        }

        cal_hig.value=``;
        cal_wih.value=``;
        setTimeout(()=>{
            cal_message.textContent=``;
        },3000);
    }
}


 cal_form.addEventListener("submit" , calculatrBm)

 