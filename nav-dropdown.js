// nav-dropdown.js
document.addEventListener('DOMContentLoaded', function() {
  // Services navigation item ko dhoondhein
  const navContainer = document.querySelector('.main-nav');
  const servicesLink = Array.from(navContainer.children).find(el => 
    el.querySelector('a') && el.querySelector('a').textContent.includes('Services')
  );
  
  // Agar services link exist karta hai toh dropdown banayein
  if (servicesLink) {
    // Dropdown HTML structure
    const dropdownHTML = `
      <div class="nav-item-with-dropdown">
        <a href="services.html">Services <span class="dropdown-arrow">▼</span></a>
        <div class="nav-dropdown">
          <a href="services.html#web">Web Design & Development</a>
          <a href="services.html#seo">Search Engine Optimization</a>
          <a href="services.html#ppc">Google Ads (PPC) Management</a>
          <a href="services.html#smm">Social Media Marketing</a>
          <a href="services.html#video">Video Editing & Production</a>
          <a href="services.html#maintenance">Website Care & Analytics</a>
        </div>
      </div>
    `;
    
    // Replace the existing Services link with dropdown
    servicesLink.outerHTML = dropdownHTML;
    
    // Mobile dropdown functionality add karein
    const newServicesItem = document.querySelector('.nav-item-with-dropdown');
    const newServicesLink = newServicesItem.querySelector('a');
    
    newServicesLink.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        newServicesItem.classList.toggle('active');
      }
    });
  }
});