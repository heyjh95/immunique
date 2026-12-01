const header = document.querySelector(".header");
const headerTrigger = document.querySelector(".section01"); // 헤더 색이 바뀌는 기준 섹션

function checkHeader() {
  // 기준 섹션 윗부분이 헤더 아래에 닿으면 .on
  const reached = headerTrigger.getBoundingClientRect().top <= 100; // 헤더 기본 높이 (펼쳐져도 기준 고정)
  header.classList.toggle("on", reached);
}

window.addEventListener("scroll", checkHeader);
checkHeader(); // 새로고침 시 중간 위치에서도 바로 적용

// gnb에 마우스 올리면 header.active, 내리면 제거
const gnb = document.querySelector(".gnb");
const depth01 = document.querySelectorAll(".depth01");

depth01.forEach((menu) => {
  menu.addEventListener("mouseenter", () => {
    header.classList.add("active");
  });
});
gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});
