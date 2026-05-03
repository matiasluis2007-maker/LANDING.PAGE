document.querySelectorAll("section").forEach(sec => {
  sec.addEventListener("mouseover", () => {
    sec.style.transform = "scale(1.02)";
    sec.style.transition = "0.3s";
  });

  sec.addEventListener("mouseout", () => {
    sec.style.transform = "scale(1)";
  });
  
});
