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

// ===== section02 영상: 마우스 올리면 재생, 빼면 처음으로 =====
// querySelector는 조건에 맞는 첫 번째 요소 1개만, querySelectorAll은 전부를 NodeList(목록)로 반환
const videos = document.querySelectorAll(".video-box video"); // video 3개를 모두 찾음

videos.forEach((video) => {
  // 목록의 영상마다 아래 이벤트를 하나씩 등록
  video.addEventListener("loadeddata", () => {
    video.pause(); // 첫 화면이 준비되면 멈춘 상태로 대기 (자동 재생 방지)
  });

  video.addEventListener("mouseenter", () => {
    // 브라우저는 소리 나는 영상의 자동/스크립트 재생을 막음 → HTML에 muted가 있어야 play()가 허용됨
    video.play(); // 마우스 올리면 재생
  });

  video.addEventListener("mouseleave", () => {
    video.pause(); // 마우스 빼면 멈춤
    video.currentTime = 0; // 재생 위치를 0초(처음)로 되돌림
  });
});
