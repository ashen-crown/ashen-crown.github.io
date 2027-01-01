# Ashen Crown

애션크라운 빈 왕좌의 새벽(Ashen Crown) 게임 소개 홈페이지입니다. GitHub Pages로 공개됩니다.

- 주소: https://ashen-crown.github.io/ (영어: https://ashen-crown.github.io/en/)
- 문의: ashencrown.support@gmail.com

이 저장소의 그림과 글은 Ashen Crown의 것이며, 허락 없이 다른 곳에 쓸 수 없습니다.
© 2026 애션크라운 스튜디오(Ashen Crown Studio). All rights reserved.
애션크라운 빈 왕좌의 새벽(Ashen Crown)은 애션크라운 스튜디오가 만든 작품입니다. 이 사이트의 그림·글·게임 화면·웹판 파일은 허락 없이 복제·배포할 수 없습니다.

## 처음 한 번 해야 하는 설정
- **구글 애널리틱스**: GA4 측정 ID(`G-`로 시작)를 `js/site.js` 맨 위 `GA_ID = ""` 따옴표 안에 넣습니다. 비워 두면 통계도, 동의 배너도 나오지 않습니다.
- **신청서(FormSubmit)**: 공개 후 첫 신청이 들어가면 FormSubmit이 ashencrown.support@gmail.com으로 확인 메일을 보냅니다. 그 메일의 버튼을 눌러야 그다음부터 신청서가 메일로 옵니다.

## 페이지 구성
- `index.html`, `en/index.html`: 한국어와 영어 소개 홈페이지 원본
- `privacy/`, `thanks/`, `404.html` (+ `en/` 아래 영어판): `tools/pages.py`에서 만들어짐
- `sitemap.xml`, `robots.txt`: `tools/build.py`가 함께 만듦
- 공유 썸네일 `img/og.jpg`·`img/og-en.jpg`, 아이콘, `site.webmanifest`: `python tools/make_images.py` (그림이 바뀔 때만)

## 고치는 방법
한·영 첫 화면의 문구와 도감 데이터는 `index.html`과 `en/index.html`에서 각각 수정합니다. 공통 스타일은 `home-0101.css`, 동작은 `js/home-0101.js`입니다.
`python tools/verify_home.py`로 링크와 파일을 확인하세요. `tools/build.py`는 하위 안내 페이지와 사이트맵 전용이며 이전 `page.template.html`로 첫 화면을 덮어쓰지 않습니다.
