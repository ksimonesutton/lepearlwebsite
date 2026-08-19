"use strict";

/* =========================================================
   LE PEARL BOUTIQUE HOTEL
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   PRELOADER
========================================================= */

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    if (preloader) {

        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";

        setTimeout(() => {
            preloader.remove();
        }, 600);

    }

});


/* =========================================================
   AOS ANIMATIONS
========================================================= */

if (window.AOS) {

    AOS.init({

        duration: 900,
        once: true,
        easing: "ease-out-cubic",
        offset: 100

    });

}


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.getElementById("navbar");

if (navbar) {

    window.addEventListener("scroll", () => {

        navbar.classList.toggle(
            "navbar-scrolled",
            window.scrollY > 40
        );

    });

}


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        const menu =
            document.querySelector(".navbar-collapse");

        if (
            menu &&
            menu.classList.contains("show") &&
            window.bootstrap
        ) {

            bootstrap.Collapse
                .getOrCreateInstance(menu)
                .hide();

        }

    });

});


/* =========================================================
   GSAP PAGE HERO ANIMATION
========================================================= */

window.addEventListener("load", () => {

    if (!window.gsap) return;


    /* PAGE HERO */

    if (document.querySelector(".page-hero")) {

        const label =
            document.querySelector(".page-hero .section-label");

        const title =
            document.querySelector(".page-hero h1");

        const description =
            document.querySelector(".page-hero p");


        if (label) {

            gsap.from(label, {

                opacity: 0,
                y: 25,
                duration: .8

            });

        }


        if (title) {

            gsap.from(title, {

                opacity: 0,
                y: 35,
                duration: 1,
                delay: .15

            });

        }


        if (description) {

            gsap.from(description, {

                opacity: 0,
                y: 25,
                duration: .8,
                delay: .35

            });

        }

    }


    /* HOME HERO */

    if (document.querySelector(".hero-section")) {

        const eyebrow =
            document.querySelector(".hero-eyebrow");

        const title =
            document.querySelector(".hero-content h1");

        const description =
            document.querySelector(".hero-description");

        const buttons =
            document.querySelector(".hero-buttons");


        if (eyebrow) {

            gsap.from(eyebrow, {

                opacity: 0,
                y: 25,
                duration: .8

            });

        }


        if (title) {

            gsap.from(title, {

                opacity: 0,
                y: 60,
                duration: 1.2,
                delay: .2

            });

        }


        if (description) {

            gsap.from(description, {

                opacity: 0,
                y: 40,
                duration: 1,
                delay: .5

            });

        }


        if (buttons) {

            gsap.from(buttons, {

                opacity: 0,
                y: 40,
                duration: 1,
                delay: .8

            });

        }

    }

});


/* =========================================================
   GALLERY IMAGE HOVER EFFECT
========================================================= */

document
    .querySelectorAll(".gallery-grid img")
    .forEach(image => {

        image.addEventListener("mousemove", event => {

            const rect =
                image.getBoundingClientRect();

            image.style.transformOrigin =
                `${event.clientX - rect.left}px
                 ${event.clientY - rect.top}px`;

        });

    });


/* =========================================================
   GALLERY LIGHTBOX
========================================================= */

const galleryImages =
    document.querySelectorAll(
        ".gallery-item img"
    );

const lightbox =
    document.querySelector(
        ".gallery-lightbox"
    );

const lightboxImage =
    document.querySelector(
        ".gallery-lightbox img"
    );

const lightboxClose =
    document.querySelector(
        ".lightbox-close"
    );

const lightboxNext =
    document.querySelector(
        ".lightbox-next"
    );

const lightboxPrev =
    document.querySelector(
        ".lightbox-prev"
    );


let currentImage = 0;


/* OPEN LIGHTBOX */

if (
    galleryImages.length &&
    lightbox &&
    lightboxImage
) {

    galleryImages.forEach((image, index) => {

        image.addEventListener("click", () => {

            currentImage = index;

            lightboxImage.src =
                image.src;

            lightboxImage.alt =
                image.alt;

            lightbox.classList.add("active");

            document.body.classList.add(
                "lightbox-open"
            );

        });

    });


    /* CLOSE */

    const closeLightbox = () => {

        lightbox.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "lightbox-open"
        );

    };


    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            closeLightbox
        );

    }


    /* NEXT */

    if (lightboxNext) {

        lightboxNext.addEventListener(
            "click",
            () => {

                currentImage++;

                if (
                    currentImage >=
                    galleryImages.length
                ) {

                    currentImage = 0;

                }

                lightboxImage.src =
                    galleryImages[
                        currentImage
                    ].src;

                lightboxImage.alt =
                    galleryImages[
                        currentImage
                    ].alt;

            }
        );

    }


    /* PREVIOUS */

    if (lightboxPrev) {

        lightboxPrev.addEventListener(
            "click",
            () => {

                currentImage--;

                if (currentImage < 0) {

                    currentImage =
                        galleryImages.length - 1;

                }

                lightboxImage.src =
                    galleryImages[
                        currentImage
                    ].src;

                lightboxImage.alt =
                    galleryImages[
                        currentImage
                    ].alt;

            }
        );

    }


    /* CLICK OUTSIDE IMAGE */

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                lightbox
            ) {

                closeLightbox();

            }

        }
    );


    /* ESC KEY */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                lightbox.classList.contains("active")
            ) {

                closeLightbox();

            }

        }
    );

}