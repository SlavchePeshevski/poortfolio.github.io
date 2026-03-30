let typedInstance;

function startTyped(lang) {
    const typedTexts = {
        mk: [
            "Ученик во СОУ Коле Нехтенин-Штип",
            "Патувач"
        ],
        en: [
            "Student At Kole Nehtenin-Stip",
            "Traveler",
            "Bartender"
        ]
    };

    if (typedInstance) {
        typedInstance.destroy();
    }

    typedInstance = new Typed(".text", {
        strings: typedTexts[lang],
        typeSpeed: 100,
        backSpeed: 100,
        backDelay: 1000,
        loop: true
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const skills = document.querySelectorAll(".skill-box");

    skills.forEach(skill => {
        skill.addEventListener("mouseenter", () => {
            const bar = skill.querySelector(".progress-bar");
            const percent = skill.getAttribute("data-percent");
            if (bar) {
                bar.style.width = percent + "%";
            }
        });

        skill.addEventListener("mouseleave", () => {
            const bar = skill.querySelector(".progress-bar");
            if (bar) {
                bar.style.width = "0";
            }
        });
    });

    const stations = document.querySelectorAll(".station");
    const boxes = document.querySelectorAll(".gallery-box");
    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");

    let index = 0;
    let interval;

    function showStation(i) {
        if (!stations.length || !boxes.length) return;

        stations.forEach(s => s.classList.remove("active"));
        boxes.forEach(b => b.classList.remove("active"));

        stations[i].classList.add("active");
        boxes[i].classList.add("active");
    }

    stations.forEach((station, i) => {
        station.addEventListener("click", () => {
            index = i;
            showStation(index);
        });
    });

    function nextSlide() {
        index = (index + 1) % stations.length;
        showStation(index);
    }

    function prevSlide() {
        index = (index - 1 + stations.length) % stations.length;
        showStation(index);
    }

    if (nextBtn && prevBtn && stations.length && boxes.length) {
        nextBtn.addEventListener("click", () => {
            clearInterval(interval);
            nextSlide();
            interval = setInterval(nextSlide, 5000);
        });

        prevBtn.addEventListener("click", () => {
            clearInterval(interval);
            prevSlide();
            interval = setInterval(nextSlide, 5000);
        });
    }

    if (stations.length && boxes.length) {
        interval = setInterval(nextSlide, 5000);
    }

    document.querySelectorAll(".gallery-box img").forEach(img => {
        img.addEventListener("click", () => {
            const div = document.createElement("div");
            div.classList.add("fullscreen");

            const fullImg = document.createElement("img");
            fullImg.src = img.src;

            div.appendChild(fullImg);
            document.body.appendChild(div);

            div.addEventListener("click", () => div.remove());
        });
    });

    const translations = {
        mk: {
            navHome: "Дома",
            navAbout: "За мене",
            navSkills: "Вештини",
            navGallery: "Галерија",
            navContact: "Контакт",

            heroTitle: "Здраво, јас сум Славче.",
            heroText: '-"Воден од љубопитноста, <br>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; и секогаш во потрага по вистината."',
            aboutBtn: "За мене",
            galleryBtn: "Галерија",

            aboutTitle: "ЗА МЕНЕ",
            aboutSubtitle: "Информации за мене",
            aboutText: `Воден од љубопитноста и постојаната желба за подобрување, <br> со ентузијазам ги прифаќам учењето, откривањето и иновацијата.

<br>Во моментот работам како шанкер, каде што ги усовршив моите комуникациски вештини и способноста да комуницирам со околината. Ова искуство ја прошири мојата перспектива и го збогати мојот личен, а и професионален развој.

Паралелно, сакам и активно ги развивам моите вештини во областа на програмирање и дизајнот, работејќи со HTML, CSS, JavaScript, C++ и PHP, додека воедно истражувам графички и веб дизајн.

Имам голема желба за патување-истражување на нови места, стекнување нови перспективи и претворање на идеи во иновативни дигитални решенија.
Во слободно време сакам да слушам музика која ме инспирира и ми овозможува моите иновации да ги претставам на компјутер каде што целиот свет може да ги види.`,

            galleryTitle: "ГАЛЕРИЈА",
            vacations: "Патувања",
            hobies: "Хоби",
            pets: "Миленици",

            contactTitle: "Контакт",
            contactSubtitle: "Контактирај ме",
            namePlaceholder: "Име",
            emailPlaceholder: "E-mail",
            messagePlaceholder: "Како можам да ти помогнам?",
            sendBtn: "Испрати",
            cvBtn: "Преземи CV",

            skillsLetters: ["В", "Е", "Ш", "Т", "И", "Н", "И", ":"]
        },

        en: {
            navHome: "Home",
            navAbout: "About",
            navSkills: "Skills",
            navGallery: "Gallery",
            navContact: "Contacts",

            heroTitle: "Hi,I'm Slavce.",
            heroText: '-"Driven by curiosity, <br>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; and always seeking the truth."',
            aboutBtn: "About Me",
            galleryBtn: "Gallery",

            aboutTitle: "ABOUT",
            aboutSubtitle: "Information about me",
            aboutText: `Driven by curiosity and the constant desire to improve, I enthusiastically embrace learning, discovery and innovation.

<br>At the moment I work as a bartender, where I have improved my communication skills and my ability to connect with people around me. This experience has expanded my perspective and enriched both my personal and professional development.

At the same time, I actively develop my skills in programming and design, working with HTML, CSS, JavaScript, C++ and PHP, while also exploring graphic and web design.

I have a great desire for traveling, discovering new places, gaining new perspectives and turning ideas into innovative digital solutions.
In my free time I enjoy listening to music that inspires me and allows me to present my ideas on the computer where the whole world can see them.`,

            galleryTitle: "GALLERY",
            vacations: "Vacations",
            hobies: "Hobbies",
            pets: "Pets",

            contactTitle: "Contact",
            contactSubtitle: "Contact Me",
            namePlaceholder: "Name",
            emailPlaceholder: "E-mail",
            messagePlaceholder: "How can I help you?",
            sendBtn: "Send",
            cvBtn: "Download CV",

            skillsLetters: ["S", "K", "I", "L", "L", "S", ":"]
        }
    };

    const langButtons = document.querySelectorAll(".lang-btn");

    function changeSkillsLetters(lang) {
        const letters = translations[lang].skillsLetters;
        const skillSpans = document.querySelectorAll(".skills-letter");

        skillSpans.forEach((span, i) => {
            if (letters[i] !== undefined) {
                span.textContent = letters[i];
                span.style.display = "inline-block";
            }
        });
    }

    function changeLanguage(lang) {
        document.querySelectorAll("[data-key]").forEach(el => {
            const key = el.getAttribute("data-key");
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        document.querySelectorAll("[data-key-placeholder]").forEach(el => {
            const key = el.getAttribute("data-key-placeholder");
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        changeSkillsLetters(lang);
        startTyped(lang);

        langButtons.forEach(btn => btn.classList.remove("active-lang"));
        const activeBtn = document.querySelector(`.lang-btn[data-lang="${lang}"]`);
        if (activeBtn) {
            activeBtn.classList.add("active-lang");
        }

        localStorage.setItem("lang", lang);
    }

    langButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            changeLanguage(lang);
        });
    });

    const savedLang = localStorage.getItem("lang") || "mk";
    changeLanguage(savedLang);
});

history.scrollRestoration = "manual";

window.onload = function () {
    window.scrollTo(0, 0);

    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        loader.style.transition = "0.5s";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
};