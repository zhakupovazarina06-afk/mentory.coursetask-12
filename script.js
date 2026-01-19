document.addEventListener('DOMContentLoaded', function () {

  const lightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    closeButton: true
  });


  AOS.init({
    duration: 1000,
    once: true
  });

});