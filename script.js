// ===============================
// Velvet Table Restaurant Website
// ===============================

// Navbar
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
});

// ===============================
// Mobile Menu
// ===============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    hamburger.classList.toggle("active");

});

// Close menu after clicking link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        hamburger.classList.remove("active");

    });

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// Scroll Progress Bar
// ===============================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ===============================
// Back To Top
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    }

    else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Menu Filter
// ===============================

const filterButtons = document.querySelectorAll(".filter-buttons button");

const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        menuCards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            }

            else if (card.classList.contains(filter)) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});

// ===============================
// Testimonials
// ===============================

const reviews = [

{
name:"Alex",
text:"Amazing ambience and delicious food. Highly recommended!"
},

{
name:"Sophia",
text:"The chef's special pasta is absolutely incredible."
},

{
name:"Daniel",
text:"One of the best luxury dining experiences I've ever had."
},

{
name:"Emma",
text:"Friendly staff, beautiful interiors, and fantastic desserts."
}

];

let reviewIndex = 0;

const reviewText = document.getElementById("review");

const customer = document.getElementById("customer");

function changeReview(){

reviewText.textContent=reviews[reviewIndex].text;

customer.textContent="- "+reviews[reviewIndex].name;

reviewIndex++;

if(reviewIndex>=reviews.length){

reviewIndex=0;

}

}

setInterval(changeReview,4000);

// ===============================
// Reservation Form
// ===============================

const bookingForm=document.getElementById("bookingForm");

bookingForm.addEventListener("submit",function(e){

e.preventDefault();

alert("🎉 Table Reserved Successfully!");

bookingForm.reset();

});

// ===============================
// Newsletter
// ===============================

const newsletter=document.getElementById("newsletterForm");

if(newsletter){

newsletter.addEventListener("submit",function(e){

e.preventDefault();

const email=document.getElementById("newsletterEmail").value;

const pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(pattern.test(email)){

alert("Thanks for subscribing!");

newsletter.reset();

}

else{

alert("Enter a valid email.");

}

});

}

// ===============================
// Scroll Reveal
// ===============================

const reveals=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show-section");

}

});

},{
threshold:0.2
});

reveals.forEach(section=>{

observer.observe(section);

});

// ===============================
// Counter Animation
// ===============================

const counters=document.querySelectorAll(".stat h3");

const speed=100;

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.innerText.replace(/\D/g,'');

const count=+counter.getAttribute("data-count") || 0;

const increment=Math.ceil(target/speed);

if(count<target){

counter.setAttribute("data-count",count+increment);

counter.innerText=(count+increment)+"+";

setTimeout(updateCounter,20);

}

else{

counter.innerText=target+"+";

}

};

updateCounter();

});

// ===============================
// Console
// ===============================

console.log("Velvet Table Loaded Successfully!");