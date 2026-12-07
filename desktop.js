document.addEventListener("DOMContentLoaded", () => {
    const activeUserE1 = document.getElementById("active-user");
    const clockE1 = document.getElementById("clock");
    const startBtn = document.getElementById("start-button");
    const startMenu = document.getElementById("start-menu");
    const saveBtn = document.getElementById("menu-save");
    const logoutBtn = document.getElementById("menu-logout");
    const desktopContainer = document.querySelector(".os-desktop");
    //-- World Wide Web constants --
    const wwwIcon = document.getElementById("icon-www");
    const wwwWindow = document.getElementById("window-www");
    const wwwHeader = document.getElementById("www-header");
    const closeWwwBtn = document.getElementById("close-www");
    const wwwHomeBtn = document.getElementById("www-home-button");
    const wwwAddressForm = document.getElementById("www-address-form");
    const wwwUrlInput = document.getElementById("www-url-input");
    const wwwViewport = document.getElementById("www-viewport");
    //--Joural constants --
    const journalIcon = document.getElementById("icon-journal");
    const journalWindow = document.getElementById("window-journal");
    const journalHeader = document.getElementById("journal-header");
    const closeJournalBtn = document.getElementById("close-journal");

    const journalPrompt = document.getElementById("journal-prompt");
    const journalYesBtn = document.getElementById("journal-yes-button");
    const journalNoBtn = document.getElementById("journal-no-button");

    const myEntryTimestampE1 = document.getElementById("my-entry-timestamp");
    const journalDisplayTitle = document.getElementById("journal-display-title");
    const journalDisplayMeta = document.getElementById("journal-display-meta");
    const journalDisplayBody = document.getElementById("journal-display-body");
    const journalSubtabs = document.querySelectorAll(".journal-subtab");

    const savedUser = localStorage.getItem("novusUser");
    if(savedUser && activeUserE1){
        activeUserE1.textContent = savedUser;
    }

    function updateClock(){
        const now = new Date();
        clockE1.textContent = now.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"});
    }
    updateClock();
    setInterval(updateClock,1000);

    if (startBtn && startMenu){
        startBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            startMenu.classList.toggle("open");
            startBtn.classList.toggle("active");
        });
        document.addEventListener("click", (e) => {
            if(!startMenu.contains(e.target) && e.target !== startBtn) {
                startMenu.classList.remove("open");
                startBtn.classList.remove("active");
            }
        });
    }

    if (saveBtn){
        saveBtn.addEventListener("click", () => {
            startMenu.classList.remove("open");
            startBtn.classList.remove("active");
            localStorage.setItem("novusSavedTime", new Date().toISOString());
            alert("NovusOS progress saved!");
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            startMenu.classList.remove("open");
            startBtn.classList.remove("active");
            localStorage.removeItem("novusUser");

            if (desktopContainer){
                desktopContainer.style.transition = "opacity 0.5s ease";
                desktopContainer.style.opacity = "0";
            }

            setTimeout(() =>{
                window.location.href = "index.html";
            }, 500);
        });
    }

    const webPages ={
        "novus://home": `
            <h1 class="web-heading">Welcome to NovusNet!</h1>
            <p class="web-subtext">Your retro getaway to NovusOS web.</p>
            <div class="bookmark-grid">
                <button class="bookmark-card" data-url="novus://news">
                    <strong>Novus Daily</strong>
                    <span>Latest system updates & local stories</span>
                </button>
                <button class="bookmark-card" data-url="novus://forum">
                    <strong>CyberBoard</strong>
                    <span>Community messages & threads</span>
                </button>
                <button class="bookmark-card" data-url="novus://about">
                    <strong>About NovusOS</strong>
                    <span>System specs & credits</span>
                </button>
            </div>
        `,
        "novus://news":`
            <h1 class="web-heading">Novus Daily</h1>
            <p class="web-heading">Issue #14 - November 2026</p>
            <p><strong>System Notice:</strong> Welcome to the newest build of NovusOs! Don't forget to check your Journal for personal notes.</p>
        `,
        "novus://forum":`
            <h1 class="web-heading">CyberBoard</h1>
            <p class="web-subtext">Pinned Discussions</p>
            <p><strong>@Sydney:</strong> Just got the new laptop running smoothly! Thanks again, Drogo! &lt;3</p>
            <p><strong>@Drogo:</strong> Great. Sorry I couldn't get my old account off of the laptop...too old for this new tech stuff lol</p>
        `,
        "novus://about":`
            <h1 class="web-heading">About NovusOS</h1>
            <p class="web-subtext">Version 1.0 Laptop Environment</p>
            <p>Built with custom pixel UI windows, local save states, and the NovusNet offline browser.</p>
        `
    };

    function navigateTo(url){
        const cleanUrl = url.trim().toLowerCase();
        wwwUrlInput.value = cleanUrl;

        if (webPages[cleanUrl]){
            wwwViewport.innerHTML = webPages[cleanUrl];
            attachBookmarkListeners();
        } else {
            wwwViewport.innerHTML = `
                <h1 class="web-heading">404 - Page Not Found</h1>
                <p class="web-subtext">NovusNet could not locate <strong>${cleanUrl}</strong>.</p>
                <button class="browser-nav-button" id="return-home-404">Return to NovusNet Home</button>
            `;
            document.getElementById("return-home-404").addEventListener("click", () => {
                navigateTo("novus://home");
            });
        }
    }

    function attachBookmarkListeners() {
        const bookmarks= wwwViewport.querySelectorAll(".bookmark-card");
        bookmarks.forEach((btn) => {
            btn.addEventListener("click",() => {
                navigateTo(btn.getAttribute("data-url"));
            });
        });
    }

    if(wwwIcon && wwwWindow){
        wwwIcon.addEventListener("click", () => {
            wwwWindow.classList.add("open");
        });
    }

    if (closeWwwBtn && wwwWindow) {
        closeWwwBtn.addEventListener("click", () => {
            wwwWindow.classList.remove("open");
        });
    }

    if(wwwHomeBtn){
        wwwHomeBtn.addEventListener("click", () => navigateTo("novus://home"));
    }

    if(wwwAddressForm){
        wwwAddressForm.addEventListener("submit",(e) => {
            e.preventDefault();
            navigateTo(wwwUrlInput.value);
        });
    }

    attachBookmarkListeners();

    if(wwwHeader && wwwWindow){
        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        wwwHeader.addEventListener("mousedown", (e) =>{
            if (e.target === closeWwwBtn) return;
            isDragging = true;
            offsetX = e.clientX - wwwWindow.offsetLeft;
            offsetY = e.clientY - wwwWindow.offsetTop;
        });

        document.addEventListener("mousemove", (e) =>{
            if (!isDragging) return;
            wwwWindow.style.left = `${e.clientX - offsetX}px`;
            wwwWindow.style.top = `${e.clientY - offsetY}px`;
        });

        document.addEventListener("mouseup",() => {
            isDragging = false;
        });
    }

    //--Journal app logic--
    let typingTimer=null;
    const journalEntries = {
        "my-entry-1":{
            title: "Entry #01",
            author: savedUser || "Detective Stevenson",
            timestamp: localStorage.getItem("novusMyEntryTime") || "12/06/2026 09:35 AM",
            text: "Hello. This is Detective Stevenson working with Helena PD. I know it's silly introducing myself to a journal that no one will read but I need to keep track of everything I find in the event I discover more information on the disappearance of Sydney. We were lucky that someone found her bright red laptop in a garbage bin not far from her home. This is the last case I'll take on before I retire. My only goal is to find the answer to her family's question: <strong>Where is Sydney?</strong>"
        },
        "sydney-entry-1":{
            title: "New Laptop!",
            author:"Sydney",
            timestamp:"09/14/2026 08:12 PM",
            text:"OMG I finally got everything set up on my BRAND. NEW. LAPTOP!!! I'm so excited!! Wowzers I should definitely start with saying who I am at least in case I get like dementia or something when I'm older LOL. My name is Sydney Fuentes and I'm 21 years old rn. My super cool friend 'Drogo' just sent me their old laptop which still such a big upgrade from what I last had! They have never told me their name funny enough so I only know them by their screen name but still a super awesome person to chat with. Now I just have to update my blog and I'll be all set. YIPPEE!!!"
        }
    };

    if (myEntryTimestampE1 && journalEntries["my-entry-1"].timestamp){
        myEntryTimestampE1.textContent = journalEntries["my-entry-1"].timestamp;
    }

    function stopTypewriter(){
        if(typingTimer){
            clearInterval(typingTimer);
            typingTimer = null;
        }
    }

    function loadJournalEntry(entryKey, animateTyping = false){
        const entry = journalEntries[entryKey];
        if(!entry) return;

        stopTypewriter();

        journalSubtabs.forEach((tab) => {
            tab.classList.toggle("active", tab.getAttribute("data-entry") === entryKey);
        });

        journalDisplayTitle.textContent = entry.title;
        journalDisplayMeta.textContent = `Author: ${entry.author} • ${entry.timestamp}`;

        if(animateTyping){
            journalDisplayBody.innerHTML = "";
            let charIndex = 0;
            typingTimer = setInterval(() => {
                if (entry.text.charAr(charIndex) === "<") {
                    const closeTagIndex = entry.text.indexOf(">", charIndex);
                    if (closeTagIndex !== -1){
                        charIndex = closeTagIndex +1;
                    }
                } else{
                     charIndex++;
                }
                
                journalDisplayBody.innerHTML = entry.text.slice(0,charIndex);
                if (charIndex >= entry.text.length){
                    stopTypewriter();
                }
            },28);
        } else {
            journalDisplayBody.innerHTML = entry.text;
        }
    }

    function focusWindow(winE1){
        document.querySelectorAll(".app-window").forEach((w) => {
            w.style.zIndex = "15";
        });
        if (winE1) winE1.style.zIndex="16";
    }

    if (journalIcon && journalWindow){
        journalIcon.addEventListener("click", () => {
            journalWindow.classList.add("open");
            focusWindow(journalWindow);

            const isStarted = localStorage.getItem("novusJournalStarted") ==="true";
            if (!isStarted){
                journalPrompt.classList.remove("hidden");
            } else{
                journalPrompt.classList.add("hidden");
                loadJournalEntry("my-entry-1", false);
            }
        });

        journalWindow.addEventListener("mousedown",() => focusWindow(journalWindow));
    }

    //--Closing Journal App--

    if (closeJournalBtn && journalWindow){
        closeJournalBtn.addEventListener("click",() => {
            stopTypewriter();
            journalWindow.classList.remove("open");
        });
    }

    if (journalNoBtn && journalWindow){
        journalNoBtn.addEventListener("click",() =>{
            stopTypewriter();
            journalWindow.classList.remove("open");
        });
    }

    if (journalYesBtn){
        journalYesBtn.addEventListener("click", () => {
            const now= new Date();
            const formattedTime = `${now.toLocaleDateString()} ${now.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })}`;
            localStorage.setItem("novusJournalStarted", "true");
            localStorage.setItem("novusMyEntryTime", formattedTime);

            journalEntries["my-entry-1"].timestamp = formattedTime;
            if (myEntryTimestampE1){
                myEntryTimestampE1.textContent = formattedTime;
            }

            journalPrompt.classList.add("hidden");
            loadJournalEntry("my-entry-1", true);
        });
    }

    journalSubtabs.forEach((tab) => {
        tab.addEventListener("click",() =>{
            const entryKey = tab.getAttribute("data-entry");
            loadJournalEntry(entryKey,false);
        });
    });

    if (journalHeader && journalWindow){
        let isDraggingJournal = false;
        let joffsetX = 0;
        let joffsetY = 0;

        journalHeader.addEventListener("mousedown",(e) => {
            if (e.target === closeJournalBtn) return;
            isDraggingJournal = true;
            joffsetX = e.clientX - journalWindow.offsetLeft;
            joffsetY = e.clientY - journalWindow.offsetTop;
        });

        document.addEventListener("mousemove",(e) => {
            if (!isDraggingJournal) return;
            journalWindow.style.left = `${e.clientX - joffsetX}px`;
            journalWindow.style.top = `${e.clientY - joffsetY}px`;
        });

        document.addEventListener("mouseup", () =>{
            isDraggingJournal = false;
        });
    }
});