// Page Navigation
const pages = document.querySelectorAll('.page');
// Smooth scrolling for nav links
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    window.scrollTo({
      top: target.offsetTop - 60, // adjust for fixed nav height
      behavior: "smooth"
    });
  });
});


// Gallery Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const galleryGrids = document.querySelectorAll('.gallery-grid');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        
        // Remove active class from all buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Hide all gallery grids
        galleryGrids.forEach(grid => grid.classList.remove('active'));
        
        // Show target gallery grid
        document.getElementById(targetTab).classList.add('active');
    });
});