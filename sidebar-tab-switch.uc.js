
// ==UserScript==
// @name        Expand sidebar when changing tabs
// @include     main
// @ignorecache
// ==/UserScript==

(() => {
    function setup() {
	
	// Establishes sidebar and expanded button
        const sidebar = document.getElementById("sidebar-container");
        const expandedButton = document.querySelector("#sidebar-button");

	//Stops if sidebar or firefox isn't running
	if (!sidebar || !expandedButton || !window.gBrowser) {
	    return;
	}

	let collapseTimer;
	let resetTimer;
	let buttonCloseTimer;

        // Watches for changes to the expanded button
        const buttonObserver = new MutationObserver(() => {

            // If button is engaged
            if (expandedButton.hasAttribute("expanded")) {

                clearTimeout(collapseTimer);
                clearTimeout(resetTimer);
                clearTimeout(buttonCloseTimer);

                sidebar.removeAttribute("tab-switched");
                sidebar.removeAttribute("tab-reset");
                sidebar.removeAttribute("button-closing");

            } else {

                // Begin first stage of closing
                clearTimeout(buttonCloseTimer);

                sidebar.removeAttribute("tab-switched");
                sidebar.removeAttribute("tab-reset");
                sidebar.setAttribute("button-closing", "");

                // After 0.25s, allow normal closing behavior
                buttonCloseTimer = setTimeout(() => {
                    sidebar.removeAttribute("button-closing");
                }, 250);
            }
        });

        buttonObserver.observe(expandedButton, {
            attributes: true,
            attributeFilter: ["expanded"]
        });

	gBrowser.tabContainer.addEventListener("TabSelect", () => {

	    //cancels previous timer values to so no overlap
	    clearTimeout(collapseTimer);
	    clearTimeout(resetTimer);
	    
	    // Skip tab switching if the mouse is already over the sidebar.
	    if (sidebar.matches(":hover") ||
		expandedButton.hasAttribute("expanded") ||
		sidebar.hasAttribute("button-closing")) {
		return;
	    }
	    
            //clears tab-reset from sidebar and sets tab-switched
	    sidebar.removeAttribute("tab-reset");
            sidebar.setAttribute("tab-switched", "");

            //after 1s clear tab-switched from sidebar and sets tab-reset
            collapseTimer = setTimeout(() => {
		sidebar.removeAttribute("tab-switched");
		sidebar.setAttribute("tab-reset", "");

		//after 0.15s clear tab-reset from sidebar
		resetTimer = setTimeout(() => {
		    sidebar.removeAttribute("tab-reset");
		}, 150);

	    }, 1000);
	});
    }

    //waits for firefox to be setup before executing code
    if (window.gBrowser) {
	setup();
    } else {
	window.addEventListener("load", setup, { once: true });
    }
})();
