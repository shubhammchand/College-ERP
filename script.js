/* ==========================================================
   GL BAJAJ SMART ERP
   Premium Script
========================================================== */

/* ================= Loader ================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 1000);

    }

});

/* ================= Live Clock ================= */

function updateClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;

    const now = new Date();

    const h = String(now.getHours()).padStart(2, "0");

    const m = String(now.getMinutes()).padStart(2, "0");

    const s = String(now.getSeconds()).padStart(2, "0");

    clock.innerHTML = `${h}:${m}:${s}`;

}

setInterval(updateClock, 1000);

updateClock();

/* ================= Sidebar Navigation ================= */

const menuItems = document.querySelectorAll(".menu li");

const pages = document.querySelectorAll(".page");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        const pageId = item.dataset.page;

        menuItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");

        pages.forEach(page => {

            page.classList.remove("active");

        });

        const target = document.getElementById(pageId);

        if (target) {

            target.classList.add("active");

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

    });

});

/* ================= Dark Mode ================= */

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

if (themeBtn) {

    themeBtn.onclick = () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

    };

}
/* ==========================================================
   COUNTER ANIMATION
========================================================== */

function animateCounter(counter){

    const target = Number(counter.dataset.target);

    const speed = 30;

    let value = 0;

    const update = () =>{

        const increment = Math.ceil(target / speed);

        if(value < target){

            value += increment;

            if(value > target) value = target;

            counter.innerText = value;

            requestAnimationFrame(update);

        }else{

            counter.innerText = target;

        }

    };

    update();

}

document.querySelectorAll("[data-target]").forEach(counter=>{

    animateCounter(counter);

});


/* ==========================================================
   PROGRESS BAR ANIMATION
========================================================== */

const progressBars=document.querySelectorAll(".progress-fill,.subject-fill,.skill-fill,.attendance-fill");

const progressObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const width=entry.target.style.width || entry.target.getAttribute("data-width");

            if(width){

                entry.target.style.width=width;

            }

        }

    });

},{
    threshold:.3
});

progressBars.forEach(bar=>{

    progressObserver.observe(bar);

});


/* ==========================================================
   SCROLL REVEAL
========================================================== */

const revealItems=document.querySelectorAll(

".glass-card,.stat-card,.subject-card,.profile-card,.marks-card,.notice-card,.achievement-card"

);

const revealObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.15
});

revealItems.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(40px)";

    item.style.transition=".8s ease";

    revealObserver.observe(item);

});


/* ==========================================================
   BUTTON RIPPLE EFFECT
========================================================== */

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        const rect=this.getBoundingClientRect();

        ripple.style.left=(e.clientX-rect.left)+"px";

        ripple.style.top=(e.clientY-rect.top)+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


/* ==========================================================
   NOTICE CARD ANIMATION
========================================================== */

document.querySelectorAll(".notice-card").forEach((card,index)=>{

    card.style.animationDelay=(index*0.2)+"s";

});


/* ==========================================================
   FLOATING ICON EFFECT
========================================================== */

document.querySelectorAll(".stat-icon i").forEach(icon=>{

    setInterval(()=>{

        icon.style.transform="translateY(-4px)";

        setTimeout(()=>{

            icon.style.transform="translateY(0px)";

        },400);

    },2500);

});
/* ==========================================================
   CHART.JS CONFIGURATION
========================================================== */

Chart.defaults.color = "#ffffff";

Chart.defaults.font.family = "Poppins";

Chart.defaults.plugins.legend.labels.color = "#ffffff";

/* ==========================================================
   INTERNAL MARKS BAR CHART
========================================================== */

const marksCanvas = document.getElementById("marksChart");

if (marksCanvas) {

    new Chart(marksCanvas, {

        type: "bar",

        data: {

            labels: [

                "DBMS",

                "OS",

                "CN",

                "DAA",

                "SE",

                "Python"

            ],

            datasets: [{

                label: "Internal Marks",

                data: [29,27,26,26,27,30],

                borderRadius:10,

                backgroundColor:[

                    "#29b6f6",

                    "#26c6da",

                    "#66bb6a",

                    "#ffca28",

                    "#ab47bc",

                    "#ef5350"

                ]

            }]

        },

        options:{

            responsive:true,

            animation:{

                duration:1800

            },

            plugins:{

                legend:{

                    display:false

                }

            },

            scales:{

                y:{

                    beginAtZero:true,

                    max:30

                }

            }

        }

    });

}

/* ==========================================================
   PERFORMANCE DOUGHNUT
========================================================== */

const performanceCanvas=document.getElementById("performanceChart");

if(performanceCanvas){

new Chart(performanceCanvas,{

type:"doughnut",

data:{

labels:[

"Excellent",

"Good",

"Average"

],

datasets:[{

data:[65,25,10],

backgroundColor:[

"#00c853",

"#2196f3",

"#ff9800"

],

borderWidth:0

}]

},

options:{

cutout:"72%",

animation:{

animateScale:true,

duration:1800

}

}

});

}

/* ==========================================================
   ATTENDANCE DOUGHNUT
========================================================== */

const attendanceCanvas=document.getElementById("attendanceChart");

if(attendanceCanvas){

new Chart(attendanceCanvas,{

type:"doughnut",

data:{

labels:[

"Present",

"Absent"

],

datasets:[{

data:[92,8],

backgroundColor:[

"#00e676",

"#ef5350"

],

borderWidth:0

}]

},

options:{

cutout:"75%",

plugins:{

legend:{

display:false

}

},

animation:{

duration:1800

}

}

});

}

/* ==========================================================
   MONTHLY ATTENDANCE TREND
========================================================== */

const trendCanvas=document.getElementById("attendanceTrendChart");

if(trendCanvas){

new Chart(trendCanvas,{

type:"line",

data:{

labels:[

"Jan",

"Feb",

"Mar",

"Apr",

"May",

"Jun"

],

datasets:[{

label:"Attendance",

data:[85,88,91,90,93,92],

borderColor:"#29b6f6",

backgroundColor:"rgba(41,182,246,.15)",

fill:true,

tension:.4,

pointRadius:5

}]

},

options:{

responsive:true,

animation:{

duration:2000

},

plugins:{

legend:{

display:false

}

}

}

});

}

/* ==========================================================
   CHART HOVER EFFECT
========================================================== */

document.querySelectorAll("canvas").forEach(canvas=>{

canvas.addEventListener("mouseenter",()=>{

canvas.style.transform="scale(1.02)";

canvas.style.transition=".3s";

});

canvas.addEventListener("mouseleave",()=>{

canvas.style.transform="scale(1)";

});

});
/* ==========================================================
   WELCOME MESSAGE
========================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        console.log("Welcome to GL Bajaj Smart ERP");

    }, 800);

});


/* ==========================================================
   AUTO ROTATING NOTICE HIGHLIGHT
========================================================== */

const notices = document.querySelectorAll(".notice-card");

let noticeIndex = 0;

if (notices.length > 0) {

    setInterval(() => {

        notices.forEach(card => {

            card.classList.remove("notice-active");

        });

        notices[noticeIndex].classList.add("notice-active");

        noticeIndex++;

        if (noticeIndex >= notices.length) {

            noticeIndex = 0;

        }

    }, 3000);

}


/* ==========================================================
   ACTIVE SIDEBAR GLOW
========================================================== */

document.querySelectorAll(".menu li").forEach(item => {

    item.addEventListener("click", () => {

        document.querySelectorAll(".menu li").forEach(menu => {

            menu.classList.remove("active");

        });

        item.classList.add("active");

    });

});


/* ==========================================================
   PAGE FADE ANIMATION
========================================================== */

document.querySelectorAll(".page").forEach(page => {

    page.style.transition = ".45s ease";

});


/* ==========================================================
   CARD HOVER TILT
========================================================== */

document.querySelectorAll(

".stat-card,.glass-card,.subject-card,.notice-card,.achievement-card,.marks-card"

).forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height / 2) / 18;

        const rotateY = (rect.width / 2 - x) / 18;

        card.style.transform =

        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* ==========================================================
   BUTTON CLICK ANIMATION
========================================================== */

document.querySelectorAll("button").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform = "scale(.95)";

        setTimeout(() => {

            btn.style.transform = "";

        }, 150);

    });

});


/* ==========================================================
   AUTO REFRESH DATE
========================================================== */

function updateDate() {

    const dateBox = document.getElementById("currentDate");

    if (!dateBox) return;

    const now = new Date();

    dateBox.innerHTML = now.toDateString();

}

updateDate();


/* ==========================================================
   SCROLL TO TOP
========================================================== */

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.id = "scrollTop";

document.body.appendChild(scrollBtn);

scrollBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.opacity = "1";

        scrollBtn.style.pointerEvents = "auto";

    } else {

        scrollBtn.style.opacity = "0";

        scrollBtn.style.pointerEvents = "none";

    }

});


/* ==========================================================
   RANDOM QUOTE OF THE DAY
========================================================== */

const quotes = [

    "Success comes from consistency.",

    "Code. Learn. Improve. Repeat.",

    "Dream big, work hard.",

    "Every expert was once a beginner.",

    "Stay focused and never give up.",

    "Discipline beats motivation."

];

const quoteText = document.querySelector(".quote");

if (quoteText) {

    const random = Math.floor(Math.random() * quotes.length);

    quoteText.innerHTML = quotes[random];

}


/* ==========================================================
   END OF SCRIPT
========================================================== */

console.log("%cGL Bajaj Smart ERP Loaded Successfully",
"color:#00E5FF;font-size:18px;font-weight:bold;");
