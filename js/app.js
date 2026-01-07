document.addEventListener('DOMContentLoaded', function(){
  const toggleButton = document.querySelector('.navbar .mobile-menu-toggle');

  const mobileMenu = document.querySelector('.navbar  .mobile-menu-items');
  toggleButton.addEventListener('click', function(){
      
      mobileMenu.classList.toggle('active');
  });
});
// change navbar background on scroll
window.addEventListener('scroll', function(){
  const navbar = document.querySelector('.navbar');
  if(window.scrollY > 0){
    navbar.classList.add('navbar-scroll');
  }else{
    navbar.classList.remove('navbar-scroll');
  }
})
// Product image slide
document.addEventListener("DOMContentLoaded", function () {

  const images = [
    "./assets/primary_product1.png",
    "./assets/product_image2.png",
    "./assets/product_image3.png",
    "./assets/product_image4.png"
  ];

  let currentIndex = 0;

  const mainImage = document.getElementById("currentImage");
  const thumbnails = document.querySelectorAll(".thumbnails img");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".nav.prev");
  const nextBtn = document.querySelector(".nav.next");

  if (!mainImage || !prevBtn || !nextBtn) {
    console.error("Gallery elements not found");
    return;
  }

  function updateGallery(index) {
    currentIndex = index;
    mainImage.src = images[currentIndex];

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    thumbnails.forEach((thumb) => {
      thumb.classList.toggle(
        "active",
        Number(thumb.dataset.index) === currentIndex
      );
    });
  }

  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", function () {
      const index = Number(this.dataset.index);
      updateGallery(index);
    });
  });

  prevBtn.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateGallery(currentIndex);
  });

  nextBtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % images.length;
    updateGallery(currentIndex);
  });

  updateGallery(0);
});


// Subscription switch
document.querySelectorAll('.product-right .subscription').forEach(sub => {
  sub.addEventListener('click', () => {
    document.querySelectorAll('.product-right .subscription')
      .forEach(s => s.classList.remove('active'));

    sub.classList.add('active');
    sub.querySelector('input').checked = true;

    const price = sub.dataset.price;
    if (price) {
      document.getElementById('activePrice').innerText = price;
    }
  });
});

// Fragrance switch
document.querySelectorAll('.product-right .fragrance-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.product-right .fragrance-card')
      .forEach(c => c.classList.remove('active'));

    card.classList.add('active');
    card.querySelector('input').checked = true;
  });
});


// Double subscription
const subscriptions = document.querySelectorAll('.subscription');
  const singlePlan = document.querySelector('.single-plan');
  const doublePlan = document.querySelector('.double-plan');
  const priceText = document.getElementById('activePrice');

  subscriptions.forEach(sub => {
    sub.addEventListener('click', () => {
      subscriptions.forEach(s => s.classList.remove('active'));
      sub.classList.add('active');

      const price = sub.dataset.price;

      if (price === "169.99") {
        singlePlan.classList.remove('active');
        doublePlan.classList.add('active');
        priceText.textContent = "169.99";
      } else {
        doublePlan.classList.remove('active');
        singlePlan.classList.add('active');
        priceText.textContent = "99.99";
      }
    });
  });

  // Accordian

  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const icon = item.querySelector('.icon');

    header.addEventListener('click', () => {
      accordionItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.icon').textContent = '+';
      });

      item.classList.add('active');
      icon.textContent = '−';
    });
  });

  // counter
  document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.product-stats__value');
    let hasAnimated = false;
  
    const countUp = (el) => {
      const target = +el.dataset.target;
      let current = 0;
      const increment = Math.ceil(target / 80);
  
      const updateCounter = () => {
        current += increment;
        if (current >= target) {
          el.textContent = target + '%';
        } else {
          el.textContent = current + '%';
          requestAnimationFrame(updateCounter);
        }
      };
  
      updateCounter();
    };
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated) {
            counters.forEach(counter => countUp(counter));
            hasAnimated = true;
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
  
    observer.observe(document.querySelector('.product-stats'));
  });
  