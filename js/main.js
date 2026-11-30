const header = document.querySelector(".header");
const sec2 = document.querySelector(".sec2");

function checkHeader() {
  // sec2 윗부분이 헤더 아래에 닿으면 .on
  const reached = sec2.getBoundingClientRect().top <= header.offsetHeight;
  header.classList.toggle("on", reached);
}

window.addEventListener("scroll", checkHeader);
checkHeader(); // 새로고침 시 중간 위치에서도 바로 적용
