const images = [
    "Product/img.png?text=Collectibles+1",
    "Product/img2.png?text=Collectibles+2",
    "Product/img3.png?text=Collectibles+3"
];

let currentIndex = 0;

function showImage(index) {
  const img = document.getElementById("carouselImage");
  img.src = images[index];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

function shopNow() {
      alert("Redirecting to the shop...");
      // window.location.href = "https://yourshop.com"; // Uncomment to redirect
    }
    
     function scrollCarousel(direction) {
      const carousel = document.getElementById("sneakerCarousel");
      const scrollAmount = 220; // Adjust based on card width + margin
      carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
      });
    }