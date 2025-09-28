const bootScreen = document.querySelector("#bootScreen");
const desktop = document.getElementById("desktop");

//bood complete hone par
function showDesktop() {
  bootScreen.classList.add("hidden"); //// trigger CSS fade-out (0.6s)
  setTimeout(() => {
    bootScreen.style.display = "none"; // remove from flow (performance & clicks)
    if (desktop) {
      desktop.classList.add("visible"); // desktop fade-in
      desktop.setAttribute("aria-hidden", "false");
      openWindow("filesWindow"); // tumhare project ke default windows
      openWindow("notesWindow");
    } else {
      console.warn("Desktop element not found");
    }
  }, 600);
}

// Initial boot wait (progress animation ~7s):
setTimeout(showDesktop, 7000);
/* 
setTimeout(showDesktop, 4200);
Yahan showDesktop sirf function ka reference hai - setTimeout ko bata rahe hain ki 4200ms baad ye function chalana hai.

Function Call (with brackets):

javascript
setTimeout(showDesktop(), 4200);  // ❌ Galat approach
*/
