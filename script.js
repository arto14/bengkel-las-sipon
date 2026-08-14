document.addEventListener(
            "DOMContentLoaded",
            function() {


                const header =
                    document.getElementById("siteHeader");

                const menuToggle =
                    document.getElementById("menuToggle");

                const navMenu =
                    document.getElementById("navMenu");


                /* ======================================
                   NAVBAR SCROLL
                ====================================== */

                function handleNavbar() {

                    if (window.scrollY > 40) {

                        header.classList.add("scrolled");

                    } else {

                        header.classList.remove("scrolled");

                    }

                }


                handleNavbar();


                window.addEventListener(
                    "scroll",
                    handleNavbar, {
                        passive: true
                    }
                );


                /* ======================================
                   MOBILE MENU
                ====================================== */

                menuToggle.addEventListener(
                    "click",
                    function() {

                        const isOpen =
                            navMenu.classList.toggle("open");

                        menuToggle.setAttribute(
                            "aria-expanded",
                            isOpen
                        );


                        const icon =
                            menuToggle.querySelector("i");


                        if (isOpen) {

                            icon.className =
                                "bi bi-x-lg";

                            menuToggle.setAttribute(
                                "aria-label",
                                "Tutup menu"
                            );

                        } else {

                            icon.className =
                                "bi bi-list";

                            menuToggle.setAttribute(
                                "aria-label",
                                "Buka menu"
                            );

                        }

                    }
                );


                /* ======================================
                   CLOSE MOBILE MENU AFTER CLICK
                ====================================== */

                navMenu
                    .querySelectorAll("a")
                    .forEach(function(link) {

                        link.addEventListener(
                            "click",
                            function() {

                                navMenu.classList.remove(
                                    "open"
                                );

                                menuToggle.setAttribute(
                                    "aria-expanded",
                                    "false"
                                );

                                const icon =
                                    menuToggle.querySelector("i");

                                icon.className =
                                    "bi bi-list";

                                menuToggle.setAttribute(
                                    "aria-label",
                                    "Buka menu"
                                );

                            }
                        );

                    });


            }
        );
        /* ==========================================
   PORTFOLIO FILTER
========================================== */

        const portfolioFilters =
            document.querySelectorAll(
                ".portfolio-filter-button"
            );

        const portfolioItems =
            document.querySelectorAll(
                ".portfolio-item"
            );


        portfolioFilters.forEach((button) => {

            button.addEventListener("click", () => {

                const filter =
                    button.dataset.filter;


                /* ACTIVE BUTTON */

                portfolioFilters.forEach((item) => {

                    item.classList.remove("active");

                });

                button.classList.add("active");


                /* FILTER ITEMS */

                portfolioItems.forEach((item) => {

                    const category =
                        item.dataset.category;


                    if (
                        filter === "all" ||
                        category === filter
                    ) {

                        item.style.display = "";

                        requestAnimationFrame(() => {

                            item.style.opacity = "1";

                        });

                    } else {

                        item.style.display = "none";

                    }

                });

            });

        });