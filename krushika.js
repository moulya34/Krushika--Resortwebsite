function showSidebar() {
  const sidebar = document.querySelector(".nav-sidebar");
  sidebar.style.display = "flex";
}
function hideSidebar() {
  const sidebar = document.querySelector(".nav-sidebar");
  sidebar.style.display = "none";
}

// end
document.addEventListener("DOMContentLoaded", function () {
  const heroContents = document.querySelectorAll(".hero-content > div");
  const hero = document.querySelector(".hero");
  let currentContentIndex = 0;

  function showContent(index) {
    heroContents.forEach((content, idx) => {
      if (idx === index) {
        content.classList.add("active");
      } else {
        content.classList.remove("active");
      }
    });
  }
  function changeBackground(index) {
    let gradient;
    switch (index) {
      case 0:
        gradient = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), ";
        hero.style.backgroundImage =
          gradient + "url('./gallery/background/sunflowers-1853323_1280.jpg')";
        break;
      case 1:
        gradient = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), ";
        hero.style.backgroundImage =
          gradient + "url('./gallery/background/field-6288341_1280.jpg')";
        break;
      case 2:
        gradient = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), ";
        hero.style.backgroundImage =
          gradient + "url('./gallery/background/backg1.jpeg')";
        break;
      case 3:
        gradient = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), ";
        hero.style.backgroundImage =
          gradient + "url('./gallery/background/farming-6959638_1280.jpg')";
        break;
      default:
        gradient = "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), ";
        hero.style.backgroundImage =
          gradient + "url('./gallery/background/sunflowers-1853323_1280.jpg')";
    }
  }
  function rotateContent() {
    currentContentIndex = (currentContentIndex + 1) % heroContents.length;
    showContent(currentContentIndex);
    changeBackground(currentContentIndex);
  }
  showContent(currentContentIndex);
  changeBackground(currentContentIndex);
  setInterval(rotateContent, 3000);
});

// end

const button = document.getElementById("menu-toggle");
const menu = document.querySelector(".menu");
button.addEventListener("click", function () {
  menu.classList.toggle("show-menu");
});

// end

// slider

document.addEventListener("DOMContentLoaded", function () {
  const prevButton = document.getElementById("prev");
  const nextButton = document.getElementById("next");
  const slides = document.querySelectorAll(".slider .list .item");
  const thumbnails = document.querySelectorAll(".thumbnail .item");
  let currentIndex = 0;
  function showSlide(index) {
    slides.forEach((slide) => {
      slide.classList.remove("active");
    });
    slides[index].classList.add("active");
  }

  function showThumbnail(index) {
    thumbnails.forEach((thumbnail) => {
      thumbnail.classList.remove("active");
    });
    thumbnails[index].classList.add("active");
  }

  function goToSlide(index) {
    currentIndex = index;
    if (currentIndex < 0) {
      currentIndex = slides.length - 1;
    } else if (currentIndex >= slides.length) {
      currentIndex = 0;
    }
    showSlide(currentIndex);
    showThumbnail(currentIndex);
  }

  prevButton.addEventListener("click", function () {
    if (currentIndex - 1 < 0) {
      goToSlide(4);
    } else {
      goToSlide(currentIndex - 1);
    }
  });
  nextButton.addEventListener("click", function () {
    if (currentIndex + 1 > 4) {
      goToSlide(0);
    } else {
      goToSlide(currentIndex + 1);
    }
  });
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", function () {
      goToSlide(index);
    });
  });
  setInterval(() => {
    if (currentIndex + 1 > 4) {
      goToSlide(0);
    } else {
      goToSlide(currentIndex + 1);
    }
  }, 5000);
  showSlide(currentIndex);
  showThumbnail(currentIndex);
});

// end

function switchAds() {
  const adsContainer1 = document.querySelector(".ads-container1");
  const adsContainer2 = document.querySelector(".ads-container2");
  const isActiveContainer1 = adsContainer1.classList.contains("active");
  adsContainer1.classList.toggle("active");
  adsContainer2.classList.toggle("active");
}
setInterval(switchAds, 3000);

// end
function search() {
  var input, filter, blogCont, h1, i, txtValue;
  input = document.getElementById("searchInput");
  filter = input.value.toUpperCase();
  blogCont = document.querySelector(".blog-cont");
  h1 = blogCont.querySelectorAll("h1");

  for (i = 0; i < h1.length; i++) {
    txtValue = h1[i].textContent || h1[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      h1[i].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}
document.getElementById("searchInput").addEventListener("input", search);

// end
function toggleCommentSection() {
  var commentSection = document.getElementById("commentSection");
  if (commentSection.style.display === "none") {
    commentSection.style.display = "block";
  } else {
    commentSection.style.display = "none";
  }
}

function toggleViewAllComments() {
  var allCommentsPopup = document.getElementById("allCommentsPopup");
  if (allCommentsPopup.style.display === "none") {
    allCommentsPopup.style.display = "block";
  } else {
    allCommentsPopup.style.display = "none";
  }
}

// end

function toggleCommentSection() {
  var commentSection = document.getElementById("commentSection");
  if (commentSection.style.display === "none") {
    commentSection.style.display = "block";
  } else {
    commentSection.style.display = "none";
  }
}

function centerPopup(popup) {
  var screenWidth = window.innerWidth;
  var screenHeight = window.innerHeight;
  var popupWidth = popup.offsetWidth;
  var popupHeight = popup.offsetHeight;
  var topPosition = (screenHeight - popupHeight) / 2;
  var leftPosition = (screenWidth - popupWidth) / 2;
  popup.style.top = topPosition + "px";
  popup.style.left = leftPosition + "px";
}
// end
