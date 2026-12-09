// Common Layout Components

export const Navbar = () => (
  <>
    {/* PPT PC1 슬라이드 2 — 로고 크기 키움 (h-11→h-14) + 헤더 높이 확장 (h-20→h-24)으로 DENTAL의 L 잘림 방지 */}
    {/* PPT PC3 슬라이드 3 — 좌측 상단 병원 로고/이름 크기 키움 */}
    <nav class="fixed top-0 left-0 right-0 z-50 nav-blur">
      <div class="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div class="flex items-center justify-between h-24 lg:h-[104px]">
          <div class="flex items-center gap-3 shrink-0">
            <a href="/" class="flex items-center group" aria-label="대구365치과 홈">
              <img
                src="/static/images/logo-horizontal-brown.png"
                alt="대구365치과 DAEGU 365 DENTAL CLINIC"
                class="h-12 lg:h-16 w-auto transition-transform duration-500 group-hover:scale-[1.03]"
                style="max-width:none;"
                width="332" height="115"
              />
            </a>
            {/* LIVE 진료 상태 — 영업시간에 따라 자동 갱신 (스크립트로 텍스트/색상 변경) */}
            <div
              id="nav-live-status"
              class="inline-flex items-center gap-1.5 text-[10px] md:text-[11px] px-2 md:px-2.5 py-1 rounded-full border transition whitespace-nowrap"
              style="background:rgba(34,197,94,0.10); border-color:rgba(34,197,94,0.35); color:#15803d;"
              role="status"
              aria-live="polite"
            >
              <span class="relative flex h-1.5 w-1.5">
                <span id="nav-live-ping" class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span id="nav-live-dot" class="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
              </span>
              <span id="nav-live-label" class="font-bold tracking-wider">LIVE</span>
              <span class="opacity-40">·</span>
              <span id="nav-live-text" class="font-semibold">진료중</span>
            </div>
          </div>

          <div class="hidden lg:flex items-center gap-5 xl:gap-7">
            <a href="/mission" class="nav-link">병원미션</a>
            {/* PPT PC3 슬라이드 1 — 의료진 호버 드롭다운 제거, 단일 링크로 변경 */}
            <a href="/doctors" class="nav-link py-8">의료진</a>
            {/* PPT PC3 슬라이드 4 — 진료안내를 상단 sub-bar로 노출 (드롭다운은 3열 메가메뉴) */}
            <div class="has-dropdown relative py-8">
              <a href="/treatments" class="nav-link">진료안내</a>
              <div class="mega-dropdown">
                {/* Column 1 — 핵심 진료 */}
                <div class="mega-col">
                  <div class="mega-col-title is-core">핵심 진료</div>
                  <a href="/treatments/implant" class="is-featured">✦ 수면임플란트</a>
                  <a href="/treatments/ortho" class="is-featured">✦ 인비절라인 (교정)</a>
                  <a href="/treatments/lamineer" class="is-featured">✦ 비니크 프리미엄 라미네이트</a>
                </div>
                {/* Column 2 — 특화 진료 */}
                <div class="mega-col">
                  <div class="mega-col-title is-sub">특화 진료</div>
                  <a href="/treatments/sleep-therapy">수면치료 시스템</a>
                  <a href="/treatments/painless-anesthesia">4단계 무통마취</a>
                  <a href="/treatments/airflow-gbt">에어플로우 (GBT)</a>
                  <a href="/treatments/pediatric-ortho">소아 교정장치</a>
                </div>
                {/* Column 3 — 일반 진료 (+ 더 보기 통합) */}
                <div class="mega-col">
                  <div class="mega-col-title is-sub">일반 진료</div>
                  <a href="/treatments/cavity-endo-crown">충치·신경치료·크라운</a>
                  <a href="/treatments/perio">치주치료</a>
                  <a href="/treatments/pediatric">소아치과</a>
                  <a href="/treatments/whitening">전문가 미백</a>
                  <a href="/treatments/icon-resin">아이콘 레진 (백반)</a>
                  <a href="/treatments/qray">Q-ray 정밀진단</a>
                  <a href="/treatments/in-house-lab">원내 디지털 기공실</a>
                  <a href="/treatments/prosthetic">보철</a>
                  <a href="/treatments/prevention">예방치과</a>
                  <a href="/treatments/aesthetic">심미치료</a>
                  <a href="/treatments/conservative">보존치료</a>
                  <div class="mega-col-divider"></div>
                  <a href="/treatments" class="is-featured">전체 진료 보기 →</a>
                </div>
              </div>
            </div>
            <div class="has-dropdown relative py-8">
              <a href="/before-after" class="nav-link">콘텐츠</a>
              <div class="dropdown">
                <a href="/before-after">비포애프터</a>
                <a href="/blog">블로그</a>
                <a href="/notices">공지사항</a>
                <a href="/dictionary">백과사전</a>
                <a href="/faq">자주묻는질문</a>
              </div>
            </div>
            <div class="has-dropdown relative py-8">
              <a href="/directions" class="nav-link">비용·내원안내</a>
              <div class="dropdown">
                <a href="/fees">비용 안내</a>
                <a href="/directions">오시는 길</a>
              </div>
            </div>
            <div class="has-dropdown relative py-8">
              <a href="/play" class="nav-link" style="color:#ec4899;font-weight:700;">🎮 플레이</a>
              <div class="dropdown">
                <a href="/play/defense">🛡️ 치석 디펜스</a>
                <a href="/play/bti">🧬 치아BTI</a>
                <a href="/play/rush">🏃 365 RUSH</a>
                <a href="/play" style="border-top:1px solid #e5d9c8;padding-top:8px;margin-top:4px;">전체 게임 보기</a>
              </div>
            </div>
          </div>

          {/* PPT PC3-S?? — 우측 상단 컴팩트 그룹 (참고사진 매칭)
              [📞 전화아이콘]  [➡로그인]  [👤+회원가입]  [📅 편리한 상담예약(파란 둥근 버튼)] */}
          <div class="flex items-center gap-3 xl:gap-4 shrink-0">
            {/* 전화 — 텍스트 없이 아이콘만 (참고사진처럼 회색 톤) */}
            <a
              href="tel:053-357-0365"
              class="hidden md:inline-flex items-center justify-center w-9 h-9 text-brown-600 hover:text-brown-900 transition"
              aria-label="전화 053-357-0365"
              title="053-357-0365"
            >
              <i class="fas fa-phone text-[17px]"></i>
            </a>
            {/* 로그인 — 텍스트 + 아이콘 */}
            <a
              href="/login"
              class="hidden md:inline-flex items-center gap-1.5 text-sm font-bold text-brown-700 hover:text-brown-950 transition"
            >
              <i class="fas fa-arrow-right-to-bracket text-[13px]"></i>
              <span>로그인</span>
            </a>
            {/* 회원가입 — 텍스트 + 아이콘 */}
            <a
              href="/signup"
              class="hidden md:inline-flex items-center gap-1.5 text-sm font-bold text-brown-700 hover:text-brown-950 transition"
            >
              <i class="fas fa-user-plus text-[13px]"></i>
              <span>회원가입</span>
            </a>
            {/* 편리한 상담예약 — 메인 CTA 버튼 (스크롤 위치에 따라 색상/텍스트 변신 — openConsultModal 클릭 직접 트리거)
                ① 0~600px:    "편리한 상담예약" — 파란
                ② 600~1500:   "내 케이스 진단받기" — 보라
                ③ 1500~3000:  "지금 예약하기" — 갈색
                ④ 3000+:      "오늘 상담 가능!" — 레드 펄스 */}
            <button
              type="button"
              id="openConsultModal"
              class="hidden md:inline-flex items-center gap-2 h-10 px-5 rounded-full text-white font-black text-sm transition-[background,box-shadow] duration-500"
              style="background:linear-gradient(135deg, #4a90e2 0%, #3b75d4 100%); box-shadow:0 4px 12px rgba(74,144,226,0.35);"
              aria-label="편리한 상담예약 모달 열기"
            >
              <i id="navCtaIcon" class="fas fa-calendar-check text-[13px]"></i>
              <span id="navCtaLabel">편리한 상담예약</span>
            </button>
            <button id="menuBtn" class="lg:hidden w-10 h-10 flex items-center justify-center text-brown-800">
              <i class="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>

    </nav>

    {/* LIVE 진료 상태 자동 갱신 — 영업시간 (월·목 09:30~21:00, 화·수·금 09:30~18:30, 토·일 09:30~17:00, 점심 12:30~14:00) */}
    <script dangerouslySetInnerHTML={{ __html: `
(function(){
  function getStatus(){
    var now = new Date();
    var day = now.getDay(); // 0=Sun ~ 6=Sat
    var mins = now.getHours() * 60 + now.getMinutes();
    // 요일별 영업시간 (분 단위)
    var SCHEDULE = {
      0: { open: 9*60+30, close: 17*60 },        // 일
      1: { open: 9*60+30, close: 21*60 },        // 월 야간
      2: { open: 9*60+30, close: 18*60+30 },     // 화
      3: { open: 9*60+30, close: 18*60+30 },     // 수
      4: { open: 9*60+30, close: 21*60 },        // 목 야간
      5: { open: 9*60+30, close: 18*60+30 },     // 금
      6: { open: 9*60+30, close: 17*60 }         // 토
    };
    var LUNCH_OPEN = 12*60+30;
    var LUNCH_CLOSE = 14*60;
    var s = SCHEDULE[day];
    if (!s) return { state:'closed', label:'CLOSED', text:'휴진' };
    if (mins < s.open) return { state:'soon', label:'SOON', text:'오픈 전' };
    if (mins >= s.close) return { state:'closed', label:'CLOSED', text:'마감' };
    // 점심시간 (평일만)
    if (day >= 1 && day <= 5 && mins >= LUNCH_OPEN && mins < LUNCH_CLOSE) {
      return { state:'lunch', label:'LUNCH', text:'점심시간' };
    }
    return { state:'open', label:'LIVE', text:'진료중' };
  }

  function paint(){
    var el = document.getElementById('nav-live-status');
    if (!el) return;
    var st = getStatus();
    var dot = document.getElementById('nav-live-dot');
    var ping = document.getElementById('nav-live-ping');
    var label = document.getElementById('nav-live-label');
    var text = document.getElementById('nav-live-text');
    if (!dot || !label || !text) return;

    if (st.state === 'open') {
      el.style.background = 'rgba(34,197,94,0.10)';
      el.style.borderColor = 'rgba(34,197,94,0.35)';
      el.style.color = '#15803d';
      dot.style.background = '#22c55e';
      if (ping) ping.style.background = '#4ade80';
      if (ping) ping.style.display = 'inline-flex';
    } else if (st.state === 'lunch') {
      el.style.background = 'rgba(234,179,8,0.10)';
      el.style.borderColor = 'rgba(234,179,8,0.4)';
      el.style.color = '#a16207';
      dot.style.background = '#eab308';
      if (ping) ping.style.background = '#facc15';
      if (ping) ping.style.display = 'inline-flex';
    } else if (st.state === 'soon') {
      el.style.background = 'rgba(59,130,246,0.10)';
      el.style.borderColor = 'rgba(59,130,246,0.35)';
      el.style.color = '#1d4ed8';
      dot.style.background = '#3b82f6';
      if (ping) ping.style.background = '#60a5fa';
      if (ping) ping.style.display = 'inline-flex';
    } else {
      el.style.background = 'rgba(120,113,108,0.12)';
      el.style.borderColor = 'rgba(120,113,108,0.35)';
      el.style.color = '#57534e';
      dot.style.background = '#a8a29e';
      if (ping) ping.style.display = 'none';
    }
    label.textContent = st.label;
    text.textContent = st.text;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', paint);
  } else {
    paint();
  }
  // 1분마다 자동 갱신
  setInterval(paint, 60000);
})();
    ` }} />

    {/* Mobile Menu */}
    <div id="mobileMenu" class="mobile-menu lg:hidden">
      <div class="flex justify-between items-center p-6 border-b border-brown-200">
        <img
          src="/static/images/logo-horizontal-brown.png"
          alt="대구365치과"
          class="h-9 w-auto"
        />
        <button id="menuClose" class="w-10 h-10 flex items-center justify-center" aria-label="메뉴 닫기">
          <i class="fas fa-times text-xl"></i>
        </button>
      </div>
      <div class="p-6 space-y-6">
        <a href="/mission" class="block text-2xl display font-medium">병원미션</a>
        <a href="/doctors" class="block text-2xl display font-medium">의료진</a>
        <div>
          <div class="text-2xl display font-medium mb-3">진료안내</div>
          <div class="pl-4 space-y-2 text-brown-700">
            <a href="/treatments/implant" class="block">· 수면임플란트</a>
            <a href="/treatments/ortho" class="block">· 인비절라인 (교정)</a>
            <a href="/treatments/lamineer" class="block">· 비니크 프리미엄 라미네이트</a>
            <a href="/treatments" class="block text-sm underline">전체 보기 →</a>
          </div>
        </div>
        <a href="/before-after" class="block text-2xl display font-medium">비포애프터</a>
        <a href="/blog" class="block text-2xl display font-medium">블로그</a>
        <a href="/notices" class="block text-2xl display font-medium">공지사항</a>
        <a href="/dictionary" class="block text-2xl display font-medium">백과사전</a>
        <a href="/faq" class="block text-2xl display font-medium">자주묻는질문</a>
        <div>
          <div class="text-2xl display font-medium mb-3">비용·내원안내</div>
          <div class="pl-4 space-y-2 text-brown-700">
            <a href="/fees" class="block">· 비용 안내</a>
            <a href="/directions" class="block">· 오시는 길</a>
          </div>
        </div>
        <div>
          <div class="text-2xl display font-medium mb-3" style="color:#ec4899;">🎮 플레이</div>
          <div class="pl-4 space-y-2 text-brown-700">
            <a href="/play/defense" class="block">· 🛡️ 치석 디펜스</a>
            <a href="/play/bti" class="block">· 🧬 치아BTI</a>
            <a href="/play/rush" class="block">· 🏃 365 RUSH</a>
            <a href="/play" class="block text-sm underline">전체 게임 보기 →</a>
          </div>
        </div>
        <div class="pt-4 border-t border-brown-200 space-y-3">
          <a href="/login" class="block">로그인</a>
          <a href="/signup" class="block">회원가입</a>
          <a href="https://naver.me/GhSIroMf" target="_blank" rel="noopener" class="flex items-center justify-center gap-2 w-full font-bold py-3 rounded-full" style="background:#03C75A;color:#fff;">
            <span class="text-xs font-black" style="background:#fff;color:#03C75A;border-radius:4px;padding:2px 6px;">N</span>
            네이버예약
          </a>
          <a href="http://pf.kakao.com/_PGaxmn" target="_blank" rel="noopener" class="flex items-center justify-center gap-2 w-full font-bold py-3 rounded-full" style="background:#FEE500;color:#191919;">
            <i class="fas fa-comment"></i>
            카카오톡 상담
          </a>
          <a href="https://www.instagram.com/daegu365dc_?igsh=MThuemZncThqOTF3ZA==" target="_blank" rel="noopener" class="flex items-center justify-center gap-2 w-full font-bold py-3 rounded-full text-white" style="background:linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5);">
            <i class="fab fa-instagram"></i>
            인스타그램
          </a>
          <a href="tel:053-357-0365" class="btn-primary w-full justify-center">
            <i class="fas fa-phone"></i> 053-357-0365
          </a>
        </div>
      </div>
    </div>

    {/* Spacer — 헤더 (h-24 = 96px) 높이 보정 */}
    <div class="h-24" aria-hidden="true"></div>

    {/* ========== 네비바 편리한 상담예약 버튼 — 페이지 스크롤 진행도(%) 기반 열정 게이지
        ┌─ 디자인 원칙 ─────────────────────────────────────────────────┐
        │ ① 색상: 차가운 블루 → 따뜻한 인디고 → 진한 오렌지 → 뜨거운 레드     │
        │ ② 텍스트: 권유 → 부드러운 요청 → 명령 → 긴급                       │
        │ ③ 진동/스케일/그림자: 모두 단계별 점진 상승                          │
        └────────────────────────────────────────────────────────────┘
        ★ 핵심 변경 — 절대 픽셀(px) 기반이 아닌 페이지 진행률(%) 기반으로 전환
        ★ 페이지 높이가 짧든 길든 동일한 비율로 단계가 진행됨
        ① 0~25%   : "편리한 상담예약"     — 차분한 블루
        ② 25~50%  : "상담 받아보세요"     — 따뜻한 인디고
        ③ 50~80%  : "지금 예약하세요!"    — 진한 오렌지
        ④ 80~100% : "오늘 바로 상담받기!" — 뜨거운 레드 (강펄스) */}
    <script dangerouslySetInnerHTML={{__html: `
      (function(){
        var btn = document.getElementById('openConsultModal');
        if (!btn) return;
        var iconEl = document.getElementById('navCtaIcon');
        var labelEl = document.getElementById('navCtaLabel');
        if (!iconEl || !labelEl) return;

        // 페이지 진행률(0.0~1.0) 기반 단계 — 페이지 길이에 비례하여 자연스럽게 데워짐
        var STATES = [
          {
            // ① 0~25% (히어로 둘러보는중) — 차분한 관찰
            minProgress: 0.00,
            label: '편리한 상담예약',
            icon: 'fa-calendar-check',
            bg: 'linear-gradient(135deg, #4a90e2 0%, #3b75d4 100%)',
            shadow: '0 4px 12px rgba(74,144,226,0.35)',
            scale: 1.0,
            anim: ''
          },
          {
            // ② 25~50% (정보 탐색중) — 살짝 따뜻해진 인디고 + 부드러운 호흡
            minProgress: 0.25,
            label: '상담 받아보세요',
            icon: 'fa-hand-holding-medical',
            bg: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            shadow: '0 6px 16px rgba(99,102,241,0.45)',
            scale: 1.02,
            anim: 'navCtaBreath 2.4s ease-in-out infinite'
          },
          {
            // ③ 50~80% (진료/사례 확인중) — 시선 끄는 오렌지 + 빠른 호흡 + 느낌표
            minProgress: 0.50,
            label: '지금 예약하세요!',
            icon: 'fa-bolt',
            bg: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
            shadow: '0 8px 20px rgba(249,115,22,0.55)',
            scale: 1.04,
            anim: 'navCtaBreathFast 1.6s ease-in-out infinite'
          },
          {
            // ④ 80~100% (페이지 끝 진입) — 뜨거운 레드 + 강한 펄스 + 불꽃
            minProgress: 0.80,
            label: '오늘 바로 상담받기!',
            icon: 'fa-fire',
            bg: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
            shadow: '0 10px 26px rgba(239,68,68,0.65)',
            scale: 1.06,
            anim: 'navCtaPulseHot 1.2s ease-in-out infinite'
          }
        ];

        var currentIdx = -1;
        var ticking = false;

        function applyState(idx) {
          if (idx === currentIdx) return;
          currentIdx = idx;
          var s = STATES[idx];
          labelEl.style.transition = 'opacity 0.25s';
          iconEl.style.transition = 'opacity 0.25s';
          labelEl.style.opacity = '0';
          iconEl.style.opacity = '0';
          setTimeout(function(){
            labelEl.textContent = s.label;
            iconEl.className = 'fas ' + s.icon + ' text-[13px]';
            labelEl.style.opacity = '1';
            iconEl.style.opacity = '1';
          }, 220);
          btn.style.background = s.bg;
          btn.style.boxShadow = s.shadow;
          btn.style.setProperty('--cta-scale', s.scale);
          btn.style.animation = s.anim;
        }

        function getScrollProgress() {
          // 스크롤 가능한 전체 높이 = 문서 높이 - 뷰포트 높이
          var doc = document.documentElement;
          var body = document.body;
          var docHeight = Math.max(
            body.scrollHeight, doc.scrollHeight,
            body.offsetHeight, doc.offsetHeight,
            body.clientHeight, doc.clientHeight
          );
          var winHeight = window.innerHeight || doc.clientHeight;
          var maxScroll = docHeight - winHeight;
          if (maxScroll <= 0) return 0; // 스크롤 불가 페이지 (짧은 페이지)
          var y = window.scrollY || window.pageYOffset || 0;
          return Math.min(1, Math.max(0, y / maxScroll));
        }

        function update() {
          var progress = getScrollProgress();
          var idx = 0;
          for (var i = STATES.length - 1; i >= 0; i--) {
            if (progress >= STATES[i].minProgress) { idx = i; break; }
          }
          applyState(idx);
          ticking = false;
        }

        window.addEventListener('scroll', function(){
          if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
          }
        }, { passive: true });
        // 리사이즈 시에도 다시 계산 (문서 높이가 바뀔 수 있음)
        window.addEventListener('resize', function(){
          if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
          }
        }, { passive: true });
        update();
      })();
    `}}/>

    {/* 네비바 CTA — 점진적 열정 게이지 애니메이션 (호흡 약 → 호흡 강 → 펄스) */}
    <style dangerouslySetInnerHTML={{__html: `
      #openConsultModal {
        --cta-scale: 1;
        transform: scale(var(--cta-scale));
      }
      #openConsultModal:hover {
        transform: scale(calc(var(--cta-scale) + 0.04)) translateY(-1px);
        filter: brightness(1.1);
      }
      /* ② 단계 — 느린 부드러운 호흡 */
      @keyframes navCtaBreath {
        0%, 100% { transform: scale(var(--cta-scale)); }
        50%      { transform: scale(calc(var(--cta-scale) + 0.015)); }
      }
      /* ③ 단계 — 빠른 호흡 + 그림자 강도 변동 */
      @keyframes navCtaBreathFast {
        0%, 100% {
          transform: scale(var(--cta-scale));
          box-shadow: 0 8px 20px rgba(249,115,22,0.55);
        }
        50% {
          transform: scale(calc(var(--cta-scale) + 0.025));
          box-shadow: 0 10px 24px rgba(249,115,22,0.7);
        }
      }
      /* ④ 단계 — 강한 펄스 (링 확산 + 스케일) */
      @keyframes navCtaPulseHot {
        0%, 100% {
          transform: scale(var(--cta-scale));
          box-shadow: 0 10px 26px rgba(239,68,68,0.65), 0 0 0 0 rgba(239,68,68,0.55);
        }
        50% {
          transform: scale(calc(var(--cta-scale) + 0.035));
          box-shadow: 0 12px 30px rgba(239,68,68,0.75), 0 0 0 12px rgba(239,68,68,0);
        }
      }
      /* === 상담 모달 STEP 인디케이터 === */
      .consult-step-dot {
        background: #f5ede1;
        color: #a08d75;
        transition: all .3s ease;
      }
      .consult-step-dot.consult-step-active {
        background: #2c1f14;
        color: #fff;
        box-shadow: 0 4px 12px rgba(44,31,20,0.25);
      }
      .consult-step-dot.consult-step-done {
        background: #c9a45e;
        color: #fff;
      }
      /* 입력 필드 invalid 상태 */
      .consult-field-error {
        border-color: #e11d48 !important;
        box-shadow: 0 0 0 3px rgba(225,29,72,0.15) !important;
      }
    `}}/>

    {/* ========== PPT 슬라이드 14 — 편리한 예약·상담 모달 (참고사진 매칭)
        구조:
        ① 상단 헤더 — "편리한 예약·상담" + 3 카드 (전화/카카오톡/네이버예약)
        ② 좌측: 진료시간 + 오시는길 / 우측: 온라인 상담예약 (요일 + 진료선택)
        ③ FAQ + 지도 ========== */}
    <div id="consultModal" class="fixed inset-0 z-50 hidden items-start justify-center px-4 py-8 overflow-y-auto" style="background:rgba(26,18,10,0.75);backdrop-filter:blur(8px);">
      <div class="bg-cream rounded-3xl shadow-2xl max-w-[920px] w-full relative my-auto" role="dialog" aria-modal="true" aria-labelledby="consultModalTitle">
        <button type="button" id="closeConsultModal" class="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-ivory shadow hover:bg-brown-100 transition" aria-label="모달 닫기">
          <i class="fas fa-times text-lg text-brown-700"></i>
        </button>

        {/* ① 헤더 영역 — 타이틀 + 3 카드 */}
        <div class="px-6 sm:px-10 pt-10 pb-8 text-center">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brown-950/8 border border-brown-300/40 mb-5">
            <i class="fas fa-calendar-check text-brown-700 text-[11px]"></i>
            <span class="text-[11px] tracking-[0.25em] text-brown-700 font-bold">예약/상담</span>
          </div>
          {/* 떠 있는 예약 패널의 제목 — 문서 제목이 아니므로 h2 대신 div (h1 보다 먼저 나오던 문제, 모양은 클래스가 전부 정함) */}
          <div id="consultModalTitle" class="display text-3xl sm:text-4xl md:text-[2.6rem] font-black tracking-tight text-brown-950 leading-tight">
            편리한 <span class="t-gold">예약 · 상담</span>
          </div>
          <p class="mt-3 text-sm sm:text-[15px] text-brown-700">
            365일 진료 — 온라인, 전화, 카카오톡으로 편하게 예약하세요
          </p>

          {/* 3카드 — 전화/카카오/네이버 */}
          <div class="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <a href="tel:053-357-0365" class="group block bg-ivory rounded-2xl border border-brown-200 p-5 hover:border-brown-400 hover:-translate-y-0.5 hover:shadow-lg transition-all text-center">
              <div class="mx-auto w-12 h-12 rounded-full bg-brown-100 text-brown-800 flex items-center justify-center mb-3 group-hover:bg-brown-200 transition">
                <i class="fas fa-phone text-[18px]"></i>
              </div>
              <div class="text-[11px] tracking-[0.2em] text-brown-500 font-bold mb-1.5">전화 예약</div>
              <div class="display text-lg font-black text-brown-950 leading-tight">053-357-0365</div>
              <div class="text-[11px] text-brown-600 mt-1.5">평일 09:30~21:00</div>
            </a>
            <a href="http://pf.kakao.com/_PGaxmn" target="_blank" rel="noopener" class="group block bg-ivory rounded-2xl border border-brown-200 p-5 hover:border-yellow-400 hover:-translate-y-0.5 hover:shadow-lg transition-all text-center">
              <div class="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-3 transition" style="background:#FEE500;color:#191919;">
                <i class="fas fa-comment text-[18px]"></i>
              </div>
              <div class="text-[11px] tracking-[0.2em] text-brown-500 font-bold mb-1.5">카카오톡 상담</div>
              <div class="display text-base font-black text-brown-950 leading-tight">@대구365치과</div>
              <div class="text-[11px] text-brown-600 mt-1.5">빠른 답변 가능</div>
            </a>
            <a href="https://naver.me/GhSIroMf" target="_blank" rel="noopener" class="group block bg-ivory rounded-2xl border border-brown-200 p-5 hover:border-green-500 hover:-translate-y-0.5 hover:shadow-lg transition-all text-center">
              <div class="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-3 transition" style="background:#03C75A;color:#fff;">
                <i class="fas fa-calendar-check text-[18px]"></i>
              </div>
              <div class="text-[11px] tracking-[0.2em] text-brown-500 font-bold mb-1.5">네이버 예약</div>
              <div class="display text-base font-black text-brown-950 leading-tight">즉시 예약</div>
              <div class="text-[11px] text-brown-600 mt-1.5">24시간 가능</div>
            </a>
          </div>
        </div>

        {/* ② 좌·우 그리드 — 진료시간/오시는길 | 온라인 상담예약 */}
        <div class="px-6 sm:px-10 pb-8 grid lg:grid-cols-[300px_1fr] gap-5 lg:gap-6">
          {/* 좌측 패널 */}
          <div class="space-y-5">
            {/* 진료시간 */}
            <div class="bg-ivory rounded-2xl border border-brown-200 p-5">
              <div class="flex items-center gap-2 mb-4">
                <i class="far fa-clock text-brown-700"></i>
                <span class="display text-sm font-black text-brown-950 tracking-tight">진료 시간</span>
              </div>
              <ul class="space-y-2 text-[13px]">
                <li class="flex items-center justify-between">
                  <span class="text-brown-600">월·목</span>
                  <span class="font-bold text-brown-950">09:30 ~ 21:00</span>
                </li>
                <li class="flex items-center justify-between">
                  <span class="text-brown-600">화·수·금</span>
                  <span class="font-bold text-brown-950">09:30 ~ 18:30</span>
                </li>
                <li class="flex items-center justify-between">
                  <span class="text-brown-600">토·일</span>
                  <span class="font-bold text-brown-950">09:30 ~ 17:00</span>
                </li>
                <li class="flex items-center justify-between pt-2 mt-2 border-t border-brown-100">
                  <span class="text-brown-500 text-[12px]">점심시간 (평일)</span>
                  <span class="font-bold text-brown-700 text-[12px]">12:30 ~ 14:00</span>
                </li>
              </ul>
            </div>

            {/* 오시는 길 */}
            <div class="bg-ivory rounded-2xl border border-brown-200 p-5">
              <div class="flex items-center gap-2 mb-3">
                <i class="fas fa-map-marker-alt text-brown-700"></i>
                <span class="display text-sm font-black text-brown-950 tracking-tight">오시는 길</span>
              </div>
              <p class="text-[13px] text-brown-800 leading-relaxed mb-3">
                대구광역시 북구 침산로 148<br/>엠브로스퀘어 7층
              </p>
              <div class="flex flex-wrap gap-1.5">
                <a href="https://naver.me/GhSIroMf" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black" style="background:#03C75A;color:#fff;">
                  <span class="text-[10px] font-black" style="background:#fff;color:#03C75A;border-radius:3px;padding:0 4px;">N</span> 네이버
                </a>
                <a href="https://maps.google.com/?q=대구365치과" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-brown-100 text-brown-800 hover:bg-brown-200 transition">
                  <i class="fab fa-google text-[10px]"></i> 구글
                </a>
                <a href="https://map.kakao.com/?q=대구365치과" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black" style="background:#FEE500;color:#191919;">
                  <i class="fas fa-map-marker-alt text-[10px]"></i> 카카오
                </a>
              </div>
            </div>
          </div>

          {/* 우측 패널 — 온라인 상담예약 (2-Step: 진료선택 → 본인정보 입력 → DB 저장) */}
          <div class="bg-ivory rounded-2xl border border-brown-200 p-6 sm:p-7" id="consultPanel">
            <div class="mb-5 flex items-start justify-between gap-3">
              <div>
                <div class="display text-lg font-black text-brown-950 tracking-tight">온라인 상담 예약</div>
                <p class="text-[12px] text-brown-600 mt-1" id="consultPanelSubtitle">양식 작성 후 담당자가 확인하여 연락드립니다.</p>
              </div>
              {/* 진행 인디케이터 */}
              <div class="flex items-center gap-1.5 shrink-0 pt-1" id="consultStepIndicator">
                <span class="consult-step-dot consult-step-active w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black" data-step="1">1</span>
                <span class="w-3 h-0.5 bg-brown-200" id="consultStepLine"></span>
                <span class="consult-step-dot w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black bg-brown-100 text-brown-400" data-step="2">2</span>
              </div>
            </div>

            {/* ===== STEP 1: 진료 선택 ===== */}
            <div class="space-y-5" id="consultStep1">
              {/* ★ 3대 핵심 진료 — 사이트 메가메뉴와 동일 라인업 (시그니처 강조) */}
              <div>
                <div class="flex items-center gap-2 mb-3">
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold/15 border border-gold/40 text-[10px] font-black text-brown-800 tracking-[0.15em]">
                    <i class="fas fa-star text-gold text-[8px]"></i>
                    SIGNATURE
                  </span>
                  <label class="text-[13px] font-bold text-brown-900">3대 핵심 진료</label>
                </div>
                <div class="grid grid-cols-3 gap-2.5">
                  {[
                    { v: '수면임플란트',     icon: 'fa-tooth',        sub: '메가젠 BD · 오스템 BA' },
                    { v: '인비절라인 (교정)', icon: 'fa-grin',         sub: '인비절라인 공인' },
                    { v: '비니크 라미네이트', icon: 'fa-star',         sub: 'VINIQUE · 원내 기공' },
                  ].map(t => (
                    <label class="cursor-pointer">
                      <input type="radio" name="consult-treatment" value={t.v} class="peer sr-only" />
                      <div class="aspect-square flex flex-col items-center justify-center text-center rounded-xl border-2 border-gold/40 bg-gold/[0.04] peer-checked:border-brown-900 peer-checked:bg-brown-900 peer-checked:text-ivory hover:border-gold hover:bg-gold/10 transition px-2 py-3">
                        <i class={`fas ${t.icon} text-[16px] mb-1.5 text-brown-800 peer-checked:text-gold`}></i>
                        <div class="text-[11px] font-black leading-tight text-brown-950">{t.v}</div>
                        <div class="text-[9px] opacity-70 mt-0.5 leading-tight">{t.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* 특화 진료 + 일반 진료 */}
              <div>
                <label class="block text-[13px] font-bold text-brown-900 mb-3">특화 · 일반 진료</label>
                <div class="grid grid-cols-3 gap-2.5">
                  {[
                    { v: '수면치료 시스템',   icon: 'fa-bed-pulse',    sub: '의식하 진정' },
                    { v: '4단계 무통마취',    icon: 'fa-shield-heart', sub: '주사 공포 ZERO' },
                    { v: '에어플로우 GBT',    icon: 'fa-wind',         sub: '무통 스케일링' },
                    { v: '소아치과',          icon: 'fa-child',        sub: '소아 교정 포함' },
                    { v: '충치·신경·크라운',  icon: 'fa-tooth',        sub: '보존치료' },
                    { v: '기타 · 잘 모르겠음', icon: 'fa-comments',    sub: '상담 후 안내' },
                  ].map(t => (
                    <label class="cursor-pointer">
                      <input type="radio" name="consult-treatment" value={t.v} class="peer sr-only" />
                      <div class="aspect-square flex flex-col items-center justify-center text-center rounded-xl border-2 border-brown-200 peer-checked:border-brown-900 peer-checked:bg-brown-900 peer-checked:text-ivory hover:border-brown-400 transition px-2 py-3">
                        <i class={`fas ${t.icon} text-[15px] mb-1.5`}></i>
                        <div class="text-[11px] font-bold leading-tight">{t.v}</div>
                        <div class="text-[9px] opacity-70 mt-0.5 leading-tight">{t.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="button"
                id="consultNextBtn"
                class="w-full py-4 rounded-full font-black text-sm tracking-wide shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all"
                style="background:linear-gradient(135deg, #5d4630 0%, #3f2f20 100%);color:var(--ivory);"
              >
                다음 단계 — 본인 정보 입력 <i class="fas fa-arrow-right ml-1.5"></i>
              </button>
            </div>

            {/* ===== STEP 2: 본인 정보 입력 — DB 저장용 ===== */}
            <div class="space-y-4 hidden" id="consultStep2">
              {/* 선택한 진료 표시 */}
              <div class="flex items-center gap-2.5 p-3 rounded-xl bg-gold/10 border border-gold/40">
                <i class="fas fa-check-circle text-gold text-base"></i>
                <div class="flex-1 min-w-0">
                  <div class="text-[10px] text-brown-600 tracking-[0.15em] font-bold">선택한 진료</div>
                  <div class="text-[13px] font-black text-brown-950 truncate" id="consultSelectedLabel">-</div>
                </div>
                <button type="button" id="consultBackBtn" class="text-[11px] text-brown-600 hover:text-brown-900 underline shrink-0">변경</button>
              </div>

              {/* 이름 */}
              <div>
                <label class="block text-[12px] font-bold text-brown-900 mb-1.5">
                  이름 <span class="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="consultName"
                  required
                  maxLength={30}
                  autoComplete="name"
                  placeholder="홍길동"
                  class="w-full px-4 py-3 rounded-xl border border-brown-200 bg-cream text-sm text-brown-950 focus:outline-none focus:border-brown-700 focus:ring-2 focus:ring-brown-700/20 transition"
                />
              </div>

              {/* 연락처 */}
              <div>
                <label class="block text-[12px] font-bold text-brown-900 mb-1.5">
                  연락처 <span class="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  id="consultPhone"
                  required
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="010-0000-0000"
                  class="w-full px-4 py-3 rounded-xl border border-brown-200 bg-cream text-sm text-brown-950 focus:outline-none focus:border-brown-700 focus:ring-2 focus:ring-brown-700/20 transition tracking-wider"
                />
                <p class="mt-1 text-[10px] text-brown-500">담당자가 이 번호로 직접 연락드립니다.</p>
              </div>

              {/* 희망 일정 — 2-col */}
              <div class="grid grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-[12px] font-bold text-brown-900 mb-1.5">희망 일자 <span class="text-brown-400 font-normal">(선택)</span></label>
                  <input
                    type="date"
                    id="consultDate"
                    class="w-full px-3 py-3 rounded-xl border border-brown-200 bg-cream text-sm text-brown-950 focus:outline-none focus:border-brown-700 transition"
                  />
                </div>
                <div>
                  <label class="block text-[12px] font-bold text-brown-900 mb-1.5">희망 시간대 <span class="text-brown-400 font-normal">(선택)</span></label>
                  <select
                    id="consultTime"
                    class="w-full px-3 py-3 rounded-xl border border-brown-200 bg-cream text-sm text-brown-950 focus:outline-none focus:border-brown-700 transition"
                  >
                    <option value="">선택</option>
                    <option value="morning">오전 (09:30-12:30)</option>
                    <option value="afternoon">오후 (14:00-18:30)</option>
                    <option value="evening">야간 (월·목 18:30-21:00)</option>
                    <option value="weekend">주말 (토·일)</option>
                    <option value="any">아무때나</option>
                  </select>
                </div>
              </div>

              {/* 메시지 */}
              <div>
                <label class="block text-[12px] font-bold text-brown-900 mb-1.5">
                  추가 메시지 <span class="text-brown-400 font-normal">(선택)</span>
                </label>
                <textarea
                  id="consultMessage"
                  rows={3}
                  maxLength={1000}
                  placeholder="증상이나 궁금하신 점을 자유롭게 적어주세요"
                  class="w-full px-4 py-3 rounded-xl border border-brown-200 bg-cream text-sm text-brown-950 focus:outline-none focus:border-brown-700 focus:ring-2 focus:ring-brown-700/20 transition resize-none"
                ></textarea>
              </div>

              {/* 개인정보 동의 */}
              <div class="space-y-2 pt-1">
                <label class="flex items-start gap-2.5 cursor-pointer p-2.5 rounded-lg hover:bg-brown-50 transition">
                  <input type="checkbox" id="consultPrivacy" class="mt-0.5 w-4 h-4 accent-brown-800 cursor-pointer shrink-0" />
                  <span class="text-[12px] text-brown-800 leading-relaxed">
                    <strong class="text-brown-950">(필수)</strong> 상담 신청을 위한 개인정보 수집·이용에 동의합니다. <a href="/privacy" target="_blank" rel="noopener" class="underline text-brown-900 font-bold">개인정보처리방침</a>
                    <br /><span class="text-[10px] text-brown-500">수집 항목: 이름, 연락처 · 수집 목적: 상담·예약 안내 · 보유 기간: 상담 완료 후 1년</span>
                  </span>
                </label>
                <label class="flex items-start gap-2.5 cursor-pointer p-2.5 rounded-lg hover:bg-brown-50 transition">
                  <input type="checkbox" id="consultMarketing" class="mt-0.5 w-4 h-4 accent-brown-800 cursor-pointer shrink-0" />
                  <span class="text-[12px] text-brown-700 leading-relaxed">
                    <strong class="text-brown-800">(선택)</strong> 진료 정보·이벤트 안내 수신에 동의합니다.
                  </span>
                </label>
              </div>

              {/* 제출 버튼 */}
              <div class="flex gap-2 pt-1">
                <button
                  type="button"
                  id="consultPrevBtn"
                  class="px-5 py-3.5 rounded-full font-bold text-[13px] border-2 border-brown-300 text-brown-800 hover:bg-brown-50 transition"
                >
                  <i class="fas fa-arrow-left mr-1.5"></i> 이전
                </button>
                <button
                  type="button"
                  id="consultSubmit"
                  class="flex-1 py-3.5 rounded-full font-black text-sm tracking-wide shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all relative overflow-hidden"
                  style="background:linear-gradient(135deg, #5d4630 0%, #3f2f20 100%);color:var(--ivory);"
                >
                  <span id="consultSubmitLabel"><i class="fas fa-paper-plane mr-1.5"></i> 상담 신청하기</span>
                  <span class="hidden" id="consultSubmitSpinner">
                    <i class="fas fa-spinner fa-spin mr-1.5"></i> 전송 중...
                  </span>
                </button>
              </div>
            </div>

            {/* ===== STEP 3: 완료 화면 ===== */}
            <div class="hidden" id="consultStep3">
              <div class="text-center py-6">
                <div class="mx-auto w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <i class="fas fa-check text-emerald-600 text-2xl"></i>
                </div>
                <div class="display text-xl font-black text-brown-950 mb-2">상담 신청 완료!</div>
                <p class="text-[13px] text-brown-700 leading-relaxed">
                  소중한 상담 신청을 접수했습니다.<br/>
                  담당자가 <strong class="text-brown-950">영업시간 내 확인 후 직접 연락</strong>드립니다.
                </p>
                <div class="mt-5 p-4 rounded-xl bg-brown-50 border border-brown-100 text-left">
                  <div class="text-[11px] text-brown-500 mb-1 tracking-[0.15em] font-bold">접수번호</div>
                  <div class="display text-lg font-black text-brown-950" id="consultReceiptId">#-</div>
                  <div class="text-[11px] text-brown-600 mt-2">
                    더 빠른 진행을 원하시면 <strong>053-357-0365</strong> 로 전화 주세요.
                  </div>
                </div>
                <button
                  type="button"
                  id="consultDoneBtn"
                  class="mt-5 px-8 py-3 rounded-full font-bold text-[13px] bg-brown-900 text-ivory hover:bg-brown-800 transition"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ③ FAQ + 지도 */}
        <div class="px-6 sm:px-10 pb-10">
          <div class="bg-ivory rounded-2xl border border-brown-200 p-6 sm:p-7 mb-5">
            <div class="text-center mb-5">
              <div class="display text-lg font-black text-brown-950 tracking-tight">예약 관련 자주 묻는 질문</div>
            </div>
            <div class="space-y-2">
              {[
                { q: '당일 예약도 가능한가요?', a: '평일에는 당일 예약이 가능하나, 야간(월·목)·주말 예약은 사전 전화 확인을 권장드립니다. (053-357-0365)' },
                { q: '예약 변경이나 취소는 어떻게 하나요?', a: '카카오톡(@대구365치과) 또는 전화(053-357-0365)로 24시간 전까지 연락 주시면 됩니다.' },
                { q: '초진 시 준비물이 있나요?', a: '신분증 1개 정도면 충분합니다. 기존 진료 기록(파노라마, CT)이 있으시면 지참해주세요.' },
                { q: '주차가 가능한가요?', a: '엠브로스퀘어 건물 지하 주차장 무료 이용 가능합니다 (진료 시 2시간).' },
              ].map((f, i) => (
                <details class="group border-b border-brown-100 last:border-b-0">
                  <summary class="flex items-center justify-between gap-3 py-3 cursor-pointer list-none">
                    <span class="text-[13px] sm:text-sm font-bold text-brown-900">{f.q}</span>
                    <i class="fas fa-chevron-down text-[11px] text-brown-500 transition-transform group-open:rotate-180"></i>
                  </summary>
                  <div class="pb-3 pl-1 text-[13px] text-brown-700 leading-relaxed">{f.a}</div>
                </details>
              ))}
            </div>
          </div>

          {/* 지도 */}
          <div class="bg-ivory rounded-2xl border border-brown-200 overflow-hidden">
            <div class="px-5 pt-4 pb-3 text-center">
              <div class="display text-base font-black text-brown-950 tracking-tight">
                <i class="fas fa-map-marker-alt text-brown-700 mr-1.5"></i>
                오시는 길
              </div>
              <p class="text-[12px] text-brown-600 mt-1">대구광역시 북구 침산로 148 엠브로스퀘어 7층</p>
            </div>
            <iframe
              src="https://map.kakao.com/?q=대구365치과 침산"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              style="width:100%;height:260px;border:0;"
              title="대구365치과 약도"
            ></iframe>
            <div class="px-5 py-3 flex flex-wrap justify-center gap-2 border-t border-brown-100">
              <a href="https://maps.google.com/?q=대구365치과+엠브로스퀘어" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-black bg-brown-100 text-brown-800 hover:bg-brown-200 transition">
                <i class="fab fa-google text-[11px]"></i> 구글 지도
              </a>
              <a href="https://naver.me/GhSIroMf" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-black" style="background:#03C75A;color:#fff;">
                <span class="text-[10px] font-black" style="background:#fff;color:#03C75A;border-radius:3px;padding:0 4px;">N</span> 네이버 지도
              </a>
              <a href="https://map.kakao.com/?q=대구365치과" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-black" style="background:#FEE500;color:#191919;">
                <i class="fas fa-map-marker-alt text-[11px]"></i> 카카오맵
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
)

/**
 * TL;DR 요약 박스 — AEO(LLM 답변 엔진) 최적화 전용 컴포넌트
 *
 * 목적: ChatGPT/Perplexity/Claude/Gemini 등이 페이지를 읽을 때 가장 먼저 인용할
 * "한 문단 직답"을 의미상 명확한 박스로 박아둠. 첫 의미 단위로 잡히도록
 * HERO 직후, 본문 도입부 전에 배치 권장.
 *
 * 구조:
 *  - summary: 핵심 1-2 문장 (LLM이 그대로 인용할 가능성 높은 자리)
 *  - bullets: 4-6개 핵심 팩트 (가격/소요시간/적응증/장비/보증 등)
 *  - cta: 선택적 다음 단계 안내 (전화/예약 링크)
 *
 * 사용 예:
 *  <TldrBox
 *    summary="수면임플란트는 의식하 진정 하에 진행하는 임플란트로, 치과공포증 환자도 꿈결처럼 편안하게 받을 수 있습니다."
 *    bullets={[
 *      { label: '가격', value: '메가젠 80만원 ~ 스트라우만 150만원' },
 *      { label: '소요 기간', value: '식립 1회 + 보철 2-4개월' },
 *      { label: '보증', value: '픽스쳐 5년 / 상부 평생' },
 *      { label: '핵심 장비', value: 'CBCT + 디지털 가이드 + IV 진정' },
 *    ]}
 *  />
 */
export const TldrBox = ({ summary, bullets, cta, label, reviewer }: {
  summary: string
  bullets: Array<{ label: string; value: string }>
  cta?: { text: string; href: string }
  label?: string
  reviewer?: { name: string; position: string; slug: string; date?: string }
}) => (
  <section class="py-10 lg:py-14 bg-cream border-y border-brown-200/40" aria-label="핵심 요약">
    <div class="max-w-[1100px] mx-auto px-6 lg:px-12">
      <div class="bg-ivory rounded-2xl p-8 lg:p-10 shadow-card border border-gold/20">
        <div class="flex items-center gap-3 mb-6 flex-wrap">
          <span class="inline-flex items-center justify-center px-3 h-7 rounded-full bg-brown-950 text-gold text-[10px] tracking-[0.2em] font-black">TL;DR</span>
          <span class="text-xs tracking-[0.3em] text-brown-500 font-semibold uppercase">{label || '한눈에 보기'}</span>
        </div>
        <p class="tldr-answer display text-xl lg:text-2xl text-brown-900 font-medium leading-relaxed mb-6">
          {summary}
        </p>
        <dl class="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {bullets.map((b) => (
            <div class="flex gap-3 py-2 border-b border-brown-100">
              <dt class="text-brown-500 font-semibold min-w-[5.5rem] tracking-wide">{b.label}</dt>
              <dd class="text-brown-800 flex-1">{b.value}</dd>
            </div>
          ))}
        </dl>
        {cta && (
          <div class="mt-6 pt-5 border-t border-brown-100">
            <a href={cta.href} class="inline-flex items-center gap-2 text-brown-900 hover:text-gold font-semibold tracking-wide">
              <i class="fas fa-arrow-right text-xs"></i>
              <span>{cta.text}</span>
            </a>
          </div>
        )}
        {reviewer && (
          <div class="mt-5 pt-4 border-t border-brown-100 flex items-center gap-2 text-xs text-brown-500">
            <i class="fas fa-user-md text-gold"></i>
            <span>
              이 내용은 <a href={`/doctors/${reviewer.slug}`} class="font-semibold text-brown-700 hover:text-gold">{reviewer.name} {reviewer.position}</a>가 의학적으로 검수했습니다.
              {reviewer.date && <span class="text-brown-400"> · 최종 검수 {reviewer.date}</span>}
            </span>
          </div>
        )}
      </div>
    </div>
  </section>
)

/**
 * 비교 표 — AEO 강력 무기. "A vs B" 검색 의도 직격 + LLM이 표 구조 그대로 인용.
 *
 * 사용 예:
 *  <ComparisonTable
 *    title="픽스쳐 5종 비교"
 *    headers={['브랜드', '원산지', '특징', '가격']}
 *    rows={[
 *      ['메가젠 ST', '대한민국', 'SLA 표면, 가성비', '80만원'],
 *      ['스트라우만 앤서지', '스위스', 'Roxolid 합금, 50년 임상', '150만원'],
 *    ]}
 *  />
 */
export const ComparisonTable = ({ title, headers, rows, caption }: {
  title?: string
  headers: string[]
  rows: string[][]
  caption?: string
}) => (
  <div class="my-10 fade-in">
    {/* 비교 표는 자기 section 을 가진 독립 구역 — h1 바로 다음에 h3 로 건너뛰던 것을 h2 로 (모양은 클래스가 전부 정함) */}
    {title && <h2 class="display text-xl lg:text-2xl font-black text-brown-900 mb-4 tracking-tight">{title}</h2>}
    <div class="overflow-x-auto rounded-2xl border border-brown-200/60 shadow-card">
      {/* PPT 모바일 슬라이드 325 — 모바일에서 셀 글자가 세로로 한 자씩 격리되지 않도록 최소 폭 확보(가로 스크롤) */}
      <table class="w-full min-w-[640px] text-sm bg-ivory">
        <thead>
          <tr class="bg-brown-950 text-gold">
            {headers.map((h) => (
              <th class="px-4 py-3 text-left font-semibold tracking-wide border-r border-brown-800/50 last:border-r-0">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr class={idx % 2 === 0 ? 'bg-ivory' : 'bg-cream/60'}>
              {row.map((cell, ci) => (
                <td class={`px-4 py-3 text-brown-800 border-r border-brown-100 last:border-r-0 ${ci === 0 ? 'font-semibold text-brown-900' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {caption && <p class="text-xs text-brown-500 mt-3 not-italic whitespace-pre-line">{caption}</p>}
  </div>
)

/**
 * 진료 페이지 담당 원장 프로필 블록 — PPT PC2 슬라이드 16~34
 *
 * 각 진료 페이지 하단에 담당 원장님의 사진 + 약력 + 상담예약 CTA를 박는다.
 * 의사 슬러그로 사진 자동 매핑 (최혜정 ↔ 김진덕 사진 스왑 반영).
 *
 * 사용 예:
 *  <DoctorProfileBlock
 *    slug="kim-seongju"
 *    name="김성주"
 *    position="대표원장 · 통합치의학과 전문의"
 *    quote="환자분의 두려움에 공감하고, 꼭 필요한 정직한 치료만 권합니다."
 *    credentials={['경북대치과대학 외래교수', '통합치의학과 전문의']}
 *    treatmentLabel="수면임플란트"
 *  />
 */
export const DoctorProfileBlock = ({ slug, name, position, quote, credentials, treatmentLabel }: {
  slug: string
  name: string
  position: string
  quote: string
  credentials?: string[]
  treatmentLabel?: string
}) => {
  // 최혜정 ↔ 김진덕 사진 스왑 (PPT 모바일 s7 / PC1 s13)
  const photoMap: Record<string, string> = {
    'kim-seongju':  '/r2/images/doctors/kim-seongju.webp',
    'kim-sangwon':  '/r2/images/doctors/kim-sangwon.webp',
    'choi-hyejung': '/r2/images/doctors/kim-jinduk.webp',
    'kim-jinduk':   '/r2/images/doctors/choi-hyejung.webp',
    'han-jieun':    '/r2/images/doctors/han-jieun.webp',
  }
  const photo = photoMap[slug] || '/static/images/doctors/team-5-main.webp'

  return (
    <section class="py-20 lg:py-24 bg-cream" aria-label={`${name} 원장 담당 진료 안내`}>
      <div class="max-w-[1100px] mx-auto px-6 lg:px-10">
        <div class="bg-ivory rounded-3xl shadow-card border border-brown-100 overflow-hidden grid md:grid-cols-12 gap-0">
          {/* 사진 */}
          <div class="md:col-span-5">
            <div class="img-frame aspect-[3/4] md:aspect-auto md:h-full overflow-hidden bg-brown-100">
              <img
                src={photo}
                alt={`${name} ${position} — 담당 진료${treatmentLabel ? `: ${treatmentLabel}` : ''}`}
                loading="lazy"
                class="w-full h-full object-cover object-[center_15%]"
              />
            </div>
          </div>
          {/* 본문 */}
          <div class="md:col-span-7 p-8 lg:p-10 flex flex-col justify-center">
            <div class="text-[10px] tracking-[0.4em] text-gold font-bold mb-3 uppercase">
              {treatmentLabel ? `${treatmentLabel} · 담당 원장` : '담당 원장'}
            </div>
            <h3 class="display text-2xl lg:text-3xl font-black tracking-tight text-brown-900 mb-2">
              {name}<br class="md:hidden" /> <span class="text-brown-600 font-medium text-xl lg:text-2xl">{position}</span>
            </h3>
            <div class="gold-divider my-5"></div>
            <p class="text-brown-800 leading-[1.85] text-[15px] mb-6 whitespace-pre-line">
              "{quote}"
            </p>
            {credentials && credentials.length > 0 && (
              <div class="flex flex-wrap gap-2 mb-6">
                {credentials.map((c) => (
                  <span class="inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full bg-brown-950/5 border border-brown-200 text-brown-700 font-semibold">
                    <i class="fas fa-certificate text-gold text-[10px]"></i>
                    {c}
                  </span>
                ))}
              </div>
            )}
            <div class="flex flex-wrap gap-2">
              <a
                href={`/doctors/${slug}`}
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm shadow-md transition hover:shadow-lg"
                style="background:linear-gradient(135deg, var(--gold), var(--brown-500));color:var(--brown-950);"
              >
                <i class="fas fa-user-doctor text-xs"></i>
                <span>{name} 원장 프로필 보기</span>
              </a>
              <a
                href="tel:053-357-0365"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm shadow-md transition hover:shadow-lg"
                style="background:var(--brown-950);color:var(--gold);"
              >
                <i class="fas fa-phone text-xs"></i>
                <span style="white-space:nowrap;">053-357-0365</span>
              </a>
              <button
                type="button"
                onclick="document.getElementById('openConsultModal')?.click()"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm shadow-md transition hover:shadow-lg border border-brown-300 bg-ivory text-brown-900 hover:bg-brown-100"
                aria-label="상담예약 모달 열기"
              >
                <i class="fas fa-calendar-check text-xs"></i>
                <span>상담예약</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// hubSelf: 허브(/regions) 자신에서는 푸터 허브 링크를 텍스트로(자기 링크 금지, INTERNAL_LINK_RULES)
export const Footer = ({ hubSelf = false }: { hubSelf?: boolean } = {}) => (
  <>
  {/* PPT PC4 슬라이드 2 — 우측 플로팅 퀵메뉴 바 복원 (전화·네이버예약·카카오·블로그·인스타·맨위로) */}
  <aside id="quick-menu" class="hidden md:flex flex-col fixed right-5 top-1/2 -translate-y-1/2 z-40 gap-2" aria-label="빠른 메뉴">
    <a href="tel:053-357-0365" class="quick-item group" aria-label="전화 상담">
      <i class="fas fa-phone"></i>
      <span class="quick-label">전화</span>
    </a>
    <a href="https://naver.me/GhSIroMf" target="_blank" rel="noopener" class="quick-item group" style="--qm:#03C75A;" aria-label="네이버 예약">
      <span class="font-black text-[15px]">N</span>
      <span class="quick-label">예약</span>
    </a>
    <a href="http://pf.kakao.com/_PGaxmn" target="_blank" rel="noopener" class="quick-item group" style="--qm:#FEE500;--qm-fg:#191919;" aria-label="카카오톡 상담">
      <i class="fas fa-comment"></i>
      <span class="quick-label">카톡</span>
    </a>
    <a href="https://blog.naver.com/nowhere2721" target="_blank" rel="noopener" class="quick-item group" style="--qm:#03C75A;" aria-label="네이버 블로그">
      <span class="font-black text-[12px]">blog</span>
      <span class="quick-label">블로그</span>
    </a>
    <a href="https://www.instagram.com/daegu365dc_?igsh=MThuemZncThqOTF3ZA==" target="_blank" rel="noopener" class="quick-item group" style="--qm:#d62976;" aria-label="인스타그램">
      <i class="fab fa-instagram"></i>
      <span class="quick-label">인스타</span>
    </a>
    <button type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})" class="quick-item group" aria-label="맨 위로">
      <i class="fas fa-chevron-up"></i>
      <span class="quick-label">TOP</span>
    </button>
  </aside>
  <footer class="footer pt-24 pb-10 mt-0 relative">
    {/* Big brand headline */}
    <div class="max-w-[1440px] mx-auto px-6 lg:px-12 mb-20 relative">
      <div class="overflow-hidden">
        {/* PPT 모바일 슬라이드 16/33/45 — 모바일에서 우측 "DENTAL" 잘림 방지: vw 축소 + 자간 타이트 */}
        <h2 class="display font-black leading-[0.95] text-ivory/95" style="font-size:clamp(1.5rem,6.6vw,8.6rem);letter-spacing:-0.02em;white-space:nowrap;padding:0.06em 0.06em;max-width:100%;">
          DAEGU<span class="text-gold mx-[0.04em]">365</span>DENTAL
        </h2>
      </div>
      <div class="gold-divider mt-8" style="width:100%;"></div>
    </div>

    <div class="max-w-[1440px] mx-auto px-6 lg:px-12 relative">
      <div class="grid md:grid-cols-12 gap-12 mb-16">
        <div class="md:col-span-4">
          <div class="mb-6">
            <img
              src="/static/images/logo-vertical-gold.png"
              alt="대구365치과 DAEGU 365 DENTAL CLINIC"
              class="h-28 w-auto"
              width="562" height="562"
            />
          </div>
          <p class="text-brown-300 text-sm leading-relaxed mb-6">
            치과공포증을 가졌던 의사가 만드는,<br/>
            두려움 없는 치과.<br/>
            <span class="text-gold display font-bold">"치과 진입의 허들을 낮추고 경험의 혁신을 이룩한다"</span>
          </p>
          <div class="flex gap-3 flex-wrap">
            <a href="https://naver.me/GhSIroMf" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 h-10 rounded-full font-bold text-sm transition hover:opacity-90" style="background:#03C75A;color:#fff;" aria-label="네이버 예약">
              <span class="text-[11px] font-black" style="background:#fff;color:#03C75A;border-radius:4px;padding:1px 5px;">N</span>
              <span>예약</span>
            </a>
            <a href="http://pf.kakao.com/_PGaxmn" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 h-10 rounded-full font-bold text-sm transition hover:opacity-90" style="background:#FEE500;color:#191919;" aria-label="카카오톡 상담">
              <i class="fas fa-comment"></i>
              <span>카카오톡</span>
            </a>
            <a href="https://blog.naver.com/nowhere2721" target="_blank" rel="noopener" class="w-10 h-10 rounded-full border border-brown-700 flex items-center justify-center hover:bg-brown-800 transition" aria-label="네이버 블로그">
              <span class="text-xs font-bold">blog</span>
            </a>
            <a href="https://www.instagram.com/daegu365dc_?igsh=MThuemZncThqOTF3ZA==" target="_blank" rel="noopener" class="w-10 h-10 rounded-full border border-brown-700 flex items-center justify-center hover:bg-brown-800 transition" aria-label="대구365치과 인스타그램">
              <i class="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div class="md:col-span-2">
          <div class="display text-base text-gold mb-4 font-bold tracking-tight" role="heading" aria-level="3">진료안내</div>
          <ul class="space-y-2 text-sm">
            <li><a href="/treatments/implant">수면임플란트</a></li>
            <li><a href="/treatments/ortho">인비절라인 (교정)</a></li>
            <li><a href="/treatments/lamineer">비니크 프리미엄 라미네이트</a></li>
            <li><a href="/treatments">전체 진료</a></li>
          </ul>
        </div>
        <div class="md:col-span-2">
          <div class="display text-base text-gold mb-4 font-bold tracking-tight" role="heading" aria-level="3">콘텐츠</div>
          <ul class="space-y-2 text-sm">
            <li><a href="/before-after">비포애프터</a></li>
            <li><a href="/blog">블로그</a></li>
            <li><a href="/dictionary">백과사전</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>
        <div class="md:col-span-4">
          <div class="display text-base text-gold mb-4 font-bold tracking-tight" role="heading" aria-level="3">내원안내</div>
          <ul class="space-y-3 text-sm text-brown-200">
            <li class="flex gap-2"><i class="fas fa-map-marker-alt mt-1 text-gold"></i>
              <span>대구광역시 북구 침산로 148<br/>엠브로스퀘어 7층<br/>{hubSelf ? <span>대구 북구 치과</span> : <a href="/regions" class="underline hover:text-ivory">대구 북구 치과</a>}</span>
            </li>
            <li class="flex gap-2"><i class="fas fa-phone mt-1 text-gold"></i>
              <a href="tel:053-357-0365">053-357-0365</a>
            </li>
            <li class="flex gap-2"><i class="fas fa-envelope mt-1 text-gold"></i>
              <a href="mailto:daegu365dc@naver.com">daegu365dc@naver.com</a>
            </li>
            <li class="flex gap-2"><i class="fas fa-clock mt-1 text-gold"></i>
              <span class="text-xs leading-relaxed">
                월·목 09:30~21:00<br/>
                화·수·금 09:30~18:30<br/>
                토·일 09:30~17:00
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div class="pt-8 border-t border-brown-800 flex flex-col md:flex-row justify-between gap-4 text-xs text-brown-400">
        <div class="space-y-1">
          <div>사업자: 대구365치과 · 대표: 김성주</div>
          <div>주소: 대구광역시 북구 침산로 148 엠브로스퀘어 7층</div>
          <div>TEL: 053-357-0365 · E: daegu365dc@naver.com</div>
          <div>개인정보 보호책임자: 김성주(대표원장) · <a href="/privacy" class="underline hover:text-ivory">개인정보처리방침</a></div>
        </div>
        <div class="text-right">
          <div>© <span data-year></span> DAEGU365 DENTAL. All Rights Reserved.</div>
        </div>
      </div>
    </div>
  </footer>
  </>
)
