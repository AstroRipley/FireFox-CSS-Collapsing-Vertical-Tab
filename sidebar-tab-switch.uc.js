
// ==UserScript==
// @name        Expand sidebar when changing tabs
// @include     main
// @ignorecache
// ==/UserScript==

(() => {
    function setup() {
	//establishes constant sidebar as the sidebar-container
	const sidebar = document.getElementById("sidebar-container");

	//Stops if sidebar or firefox isn't running
	if (!sidebar || !window.gBrowser) {
	    return;
	}

	let collapseTimer;
	let resetTimer;

	gBrowser.tabContainer.addEventListener("TabSelect", () => {

	    //cancels previous timer values to so no overlap
	    clearTimeout(collapseTimer);
	    clearTimeout(resetTimer);
	    
	    // Skip tab switching if the mouse is already over the sidebar.
	    if (sidebar.matches(":hover") || document.querySelector("#sidebar-button[expanded]")) {
		return;
	    }
	    
            //clears tab-reset from sidebar and sets tab-switched
	    sidebar.removeAttribute("tab-reset");
            sidebar.setAttribute("tab-switched", "");

            //after 1s clear tab-switched from sidebar and sets tab-reset
            collapseTimer = setTimeout(() => {
		sidebar.removeAttribute("tab-switched");
		sidebar.setAttribute("tab-reset", "");

		//after 0.35s clear tab-reset from sidebar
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
