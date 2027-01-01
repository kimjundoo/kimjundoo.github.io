# 김앤리사과 홈페이지 리뉴얼 (kimandlee.com)

포천 신북면 '김앤리사과' 공식 홈페이지 리뉴얼용 **순수 정적 웹사이트**입니다.
빌드 도구 없이 `index.html` · `styles.css` · `script.js` · `assets/` 만으로 동작하므로
아이비로호스팅 FTP에 그대로 올리거나 GitHub Pages에 연결해 바로 사용할 수 있습니다.

## 폴더 구성

```
kimandlee-renewal/
├── index.html      # 전체 페이지 (시맨틱 마크업, JSON-LD LocalBusiness 포함)
├── styles.css      # 디자인 시스템 · 반응형 · 모바일 드로어 메뉴 · 스크롤 리빌
├── script.js       # 헤더 스크롤 상태 · 모바일 메뉴 · 활성 메뉴 · 계좌 복사 · 연도
├── assets/         # 실제 농장·상품 사진 10장, 주변 볼거리 사진 6장, 블로그 사진 21장, 자체 호스팅 글꼴
│   ├── places/     # 포천 가볼 만한 곳 사진 6장 (출처·라이선스는 index.html 카드에 표기)
│   ├── blog/       # 네이버 블로그에 올렸던 과수원 사진 21장 (과수원 기록 21편 글마다 한 장씩, 그중 일부는 사계절 사과밭·품종 카드에도 사용)
│   └── fonts/      # OFL 라이선스 글꼴 서브셋 2종 + 라이선스 전문(OFL-*.txt)
└── README.md
```

### 사용한 이미지 출처

| 파일 | 출처 |
| --- | --- |
| `hero-orchard.jpg`, `story-orchard.jpg`, `blossom.jpg`, `apples-closeup.jpg`, `apples-branch.jpg`, `farm-landscape.jpg` | 구글 드라이브 `이기순 소책자.pptx` 내 실제 과수원·사과 사진 (날짜 스탬프 부분 크롭) |
| `product-busa-5kg.jpg`, `product-busa-10kg.jpg` | 네이버 스마트스토어 김앤리사과 상품 이미지 |
| `product-juice.jpg`, `product-juice-pouch.jpg` | 네이버 스마트스토어 사과즙 상품 이미지 |
| `places/herb-island.jpg` 등 | Wikimedia Commons [Korea-Pocheon-Herb Island-Sunflower an others-01.jpg](https://commons.wikimedia.org/wiki/File:Korea-Pocheon-Herb_Island-Sunflower_an_others-01.jpg) — Jinho Jung, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `places/art-valley.jpg` 등 | Wikimedia Commons [Art Valley In Korea (65750913).jpeg](https://commons.wikimedia.org/wiki/File:Art_Valley_In_Korea_(65750913).jpeg) — Sakku Cat, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `places/sinbuk-oncheon.jpg` | 한국관광공사 대한민국 구석구석 `신북온천리조트` 대표 사진(940×626) — 공공누리(출처표시) 공공저작물, **원본 바이트 그대로 사용** |
| `places/sanjeong-lake.jpg` | 한국관광공사 대한민국 구석구석 `포천 산정호수` 대표 사진(940×627) — 공공누리(출처표시) 공공저작물, **원본 바이트 그대로 사용** |
| `places/hantan-skybridge.jpg` | 한국관광공사 대한민국 구석구석 `포천 한탄강 하늘다리` 대표 사진(940×627) — 공공누리(출처표시) 공공저작물, **원본 바이트 그대로 사용** |
| `places/arboretum.jpg` 등 | Wikimedia Commons [국립수목원 전나무숲 01](https://commons.wikimedia.org/wiki/File:%EA%B5%AD%EB%A6%BD%EC%88%98%EB%AA%A9%EC%9B%90_%EC%A0%84%EB%82%98%EB%AC%B4%EC%88%B2_(Needle_Fir_forest_in_the_Korea_National_Arboretum)_01.jpg) — Pulpitara, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

| `blog/spring-orchard.jpg` 등 21장 | 김앤리사과 네이버 블로그(blog.naver.com/canlab)에 직접 올렸던 글의 사진 — 2026-12-29 백업(`downloads/naver-blog-privacy-2026-12-29/_raw/`)에서 고른 사진. 21편 중 18편은 개인정보·인물·문서가 없는 과수원 사진, 마지막 3편(눈 썰매·가지 파쇄·FOOD WEEK 강소농 대전)은 사용자 지시로 그 글의 작업·행사 사진을 쓰되 옛 가격표 사진은 제외 |

장소 사진은 모두 `assets/places/`에 로컬 저장(외부 핫링크 없음)했습니다.

- **블로그 사진 21장**(`assets/blog/`): 2013~2017년 네이버 블로그 104편 중 사과밭 이야기 21편의 원문 글(로그번호)마다 사진을 한 장씩 짝지어 **21편 모두 사진 카드**로 넣었습니다(기존 10장 + 2026-12-30 추가 11장: `young-hongro-2015`, `pruning-hongro`, `spring-rain-buds`, `blossom-cluster`, `pheromone-trap`, `aori-red`, `september-kiku`, `hongro-september`, `winter-sled`, `branch-mulching`, `foodweek-2016`). 먼저 넣은 8장은 사과꽃·꽃봉오리·꽃사과·어린 홍로·익은 홍로·아오리·기꾸8호(부사)·기꾸나무·단풍과 낙엽·눈 덮인 과수원·노린재 트랩처럼 사람·옛 전화번호·가격·문서가 없는 것만 골랐습니다. 마지막 3편은 사용자 지시로 그 글의 눈 썰매·작업·강소농 부스 사진을 쓰되 옛 가격표·옛 전화번호가 찍힌 사진은 빼고 골랐습니다: `winter-sled`(눈길을 썰매로 내려가는 뒷모습), `branch-mulching`(가지파쇄기에 가지를 넣는 작업자 뒷모습), `foodweek-2016`(포천시 강소농 부스, '포천시' 간판). 이 3장에는 방문객 뒷모습과 작업자·부스 관계자 얼굴이 작게 찍혀 있으나 어린이 얼굴 클로즈업이나 번호판·옛 전화번호·가격표·신분증은 없습니다. 원본에서 카메라 날짜 스탬프와 사진 워터마크가 있던 부분(아래쪽·왼쪽 잘라냄)은 크롭했고(`winter-sled`는 아래 52px, `branch-mulching`은 아래 84px), EXIF 등 메타데이터를 지워 RGB로 다시 저장(JPEG 품질 84, progressive, 가로 최대 1200px)했습니다. `winter-sled`는 원본 사진 폭이 550px이어서 다른 사진보다 작습니다. 같은 사진이 `#seasons`(사계절 사과밭·품종 카드)에도 쓰입니다.

- **Wikimedia Commons 3장**(허브아일랜드·포천아트밸리·국립수목원): 800×533으로 크기 조정(아트밸리·수목원은 가운데 3:2 크롭)하고 AVIF·WebP·JPG로 변환했습니다. 카드마다 작성자, 원본 파일 제목과 링크, 라이선스 링크(CC BY-SA 2.0 / CC BY 3.0 / CC BY-SA 3.0), 변경 내용(크롭·크기 조정·포맷 변환)을 적었습니다. CC BY-SA 사진은 변경한 사진도 같은 라이선스로 제공한다고 명시했습니다.
- **한국관광공사 3장**(신북온천·산정호수·한탄강 하늘다리): 2026-12-24 재확인 결과, 대한민국 구석구석 상세 페이지와 공개 API 응답에는 사진별 공공누리 세부 유형(`cpyrhtDivCd`: 제1유형 또는 제3유형)이 표시되지 않았고, 데이터포털 TourAPI는 인증키가 있어야 조회할 수 있었습니다. TourAPI 사진은 제1유형·제3유형만 제공되며 제3유형은 변경 금지이므로, 어느 유형이든 조건을 충족하도록 **크기 조정·포맷 변환 없이 CDN 원본 JPEG을 그대로** 사용하고(sha256 일치 확인) 카드에는 특정 유형을 단정하지 않고 "공공누리(출처표시) 공공저작물 · 원본 이미지 그대로 사용"으로 적었습니다. 세부 유형을 확정하려면 공공데이터포털 TourAPI 인증키로 `detailImage2`의 `cpyrhtDivCd`를 확인해야 합니다.

과수원·상품 사진 원본은 `work/kimandlee-renewal-reference/`, `downloads/drive-kimandlee/`, 장소 사진 원본과 재설치 자료는 `work/kimandlee-places-photos/`·`downloads/kimandlee-places-photos-2026-12-24/`에 있습니다. (`reference` 폴더는 배포 대상이 아닙니다.)

### 웹폰트 (2026-12-24부터 자체 호스팅)

- **KimAndLee Sans** — Pretendard Variable(OFL 1.1)의 서브셋, `assets/fonts/KimAndLeeSans-subset.woff2` (약 125KB)
- **KimAndLee Serif** — Noto Serif KR(OFL 1.1)의 서브셋, `assets/fonts/KimAndLeeSerif-subset.woff2` (약 193KB)
- 두 글꼴 모두 `index.html`·`script.js`에 쓰인 글자만 남겨 축소했습니다. 글꼴을 추가하거나 문구를 크게 바꾸면 빠진 글자는 시스템 글꼴로 대체되므로, 필요하면 원본 글꼴(OFL)로 다시 서브셋을 만들어 바꿉니다. 2026-12-30 `#health` 섹션 추가 때 새 글자를 포함해 다시 만들었습니다.
- Pretendard는 OFL에 예약 글꼴 이름('Pretendard')이 있어, 수정한 서브셋은 이름을 KimAndLee Sans/Serif로 바꿔 배포합니다. 라이선스 전문은 `assets/fonts/OFL-Pretendard.txt`, `assets/fonts/OFL-NotoSerifKR.txt`.
- 이전에 쓰던 Google Fonts·jsDelivr CDN 요청은 모두 제거했습니다(외부 도메인으로 나가는 요청 0건).

### 사과의 영양과 건강 정보 (`#health`, 2026-12-30 추가)

- `#seasons`(03 사계절 사과밭) 뒤에 `04 — 사과의 영양과 건강 정보` 섹션을 넣고, 뒤 섹션 눈썹 번호를 `05`~`10`으로 다시 매겼습니다. 푸터 '둘러보기'에 `사과 건강 정보` 링크를 추가했습니다(상단 내비는 그대로).
- 100g당 영양 성분표는 농촌진흥청 국립농업과학원 농식품 올바로 **국가표준식품성분 DB** `사과, 생것`(농진청 '20, 사과 생것 평균값)과 농식품정보누리 `사과(부사) 영양 정보`(원자료: 농촌진흥청 국가표준식품성분표 제9차 개정판, 2017)를 나란히 실었습니다. USDA FoodData Central `Apples, raw, with skin`(FDC ID 171688)은 참고 수치로만 인용했습니다.
- 핵심 영양 카드 6개(식이섬유·펙틴, 폴리페놀·퀘르세틴, 칼륨, 비타민 C·유기산, 수분·열량, 껍질째 먹는 법·보관)와 참고 출처 6곳은 2026-12-30 직접 열어 확인한 내용만 적었습니다. 출처는 농식품 올바로(국가표준식품성분 DB), 농촌진흥청 농사로 `이달의 식재료 — 사과`, 식품의약품안전처 식품안전나라 `잔류농약 효과적 제거법`, 농식품정보누리 `사과(부사) 영양 정보`, Harvard T.H. Chan School of Public Health The Nutrition Source `Apples`, USDA FoodData Central `Apples, raw, with skin`입니다.
- 식품표시광고법을 고려해 질병의 예방·치료 효능으로 오인할 표현은 쓰지 않았고, 섹션 상단에 `아래 내용은 일반적인 식품·영양 정보이며, 김앤리사과의 특정 제품에 대한 질병 예방·치료 효능을 뜻하지 않습니다.` 안내를 넣었습니다.

### 2027 사과나무 분양 사전 예약 (`#adopt`, 2026-12-31 추가)

- `#juice` 뒤, `#story` 앞에 `#adopt` 섹션을 넣고 뒤 섹션 눈썹 번호를 `04`~`11`로 다시 매겼습니다. 상단·모바일 메뉴와 푸터 '둘러보기'에 `사과나무 분양` 링크를 추가했습니다.
- 확정 조건: 1그루 200,000원, 20그루 한정 선착순 사전 예약, 최소 20kg 보장(부족분 보충), 가을(10~11월) 방문 수확 체험 또는 택배 발송(택배비 등은 예약 시 안내), 가족·지인 이름표 부착 및 봄·여름 성장 사진 소식, 1~2월 예약 → 3~4월 이름표 부착 → 10~11월 수확.
- 신청 버튼은 `#contact`로 이동, `tel:010-9497-2469`, `sms:010-9497-2469`(기존 홈페이지 전화번호와 동일). 결제 모듈 없이 문의만 받고, 입금 계좌번호는 예약 문의 확인 후 개별 안내한다는 문구만 둡니다.
- 사진은 기존 `assets/blossom.*`, `assets/blog/summer-green-apples.jpg`, `assets/apples-closeup.*`의 실제 과수원 사진만 사용했습니다. 새 글자에 맞춰 자체 호스팅 한글 서브셋 글꼴 2종을 다시 만들었습니다.

### 개인정보 · 이용 안내

- 푸터 하단(`#legal`)에 문의 칸의 개인정보 수집·이용(수집 항목·목적·보유 6개월·동의 거부 권리), 문의 접수에 쓰는 Google Forms·스프레드시트 저장, 주문·결제는 판매 플랫폼 약관 적용, GitHub Pages 호스팅의 서버 접속 기록 가능성, 쿠키 없는 방문 통계(GoatCounter), 글꼴·사진 라이선스를 안내합니다.
- 이 사이트는 쿠키·localStorage를 쓰지 않으며, 방문 통계는 쿠키 없이 개인을 식별하지 않는 GoatCounter(무료·오픈소스)만 사용합니다. 외부 폰트는 자체 호스팅 그대로입니다.
- 이 문서는 기술·표기 정비이며 변호사의 법률 자문을 대신하지 않습니다.

### 주문·문의 남기기와 방문 통계 (2026-12-29 추가)

- **문의 칸(`#contact`)**: `index.html`의 `<form id="contact-form">`이 Google Form `김앤리사과 주문·문의 남기기`(폼 ID `1A9Y1v0_l29apnpYgUdLJqCiKLEKzqFvfRweqpJSaSJ8`)의 `formResponse`로 `fetch(..., {mode:'no-cors'})` POST합니다. JS가 없으면 브라우저 기본 제출로 같은 주소에 보냅니다.
  - 응답 주소: `https://docs.google.com/forms/d/e/1FAIpQLScdSMDD99xtwunprsfjckVZqbh5wDpEq9WowFuuOdHaeYp2-A/viewform`
  - 응답 스프레드시트: `김앤리사과 주문·문의 응답` (시트 ID `13XzQ6iJ0SqEd_TaEepyTlOmLmykjVxcMYmQgVJmT8Lw`, 첫 탭 `설문지 응답 시트1`, 표 `Form_Responses`)
  - 필드 이름: 이름 `entry.1198273295` · 연락처 `entry.54537841` · 문의 종류 `entry.1832594189` (드롭다운) · 문의 내용 `entry.1696460756` · 개인정보 동의 `entry.1055737820`(체크박스, 값은 옵션 문구 그대로). 질문을 바꾸면 `entry.` 번호도 바뀌니 폼 응답 페이지 HTML의 `FB_PUBLIC_LOAD_DATA_`에서 다시 확인합니다.
  - 아침 브리핑에서 새 문의 확인: `gog forms responses list 1A9Y1v0_l29apnpYgUdLJqCiKLEKzqFvfRweqpJSaSJ8` 또는 `gog sheets get 13XzQ6iJ0SqEd_TaEepyTlOmLmykjVxcMYmQgVJmT8Lw '설문지 응답 시트1!A2:F20'`
- **방문 통계**: GoatCounter `kimandlee` 계정(대시보드 `https://kimandlee.goatcounter.com`). `<head>`의 `data-goatcounter="https://kimandlee.goatcounter.com/count"` 스크립트가 유일한 외부 요청이며, 쿠키를 쓰지 않습니다. `script.js`는 메뉴 클릭(`section-<id>`)과 문의 폼 접수(`contact-submit`)를 GoatCounter 이벤트로 셉니다.

## 배포 방법

### 1) 아이비로호스팅 FTP (기존 kimandlee.com)

1. FTP 클라이언트(FileZilla 등)로 아이비로호스팅 계정에 접속합니다.
2. 현재 `kimandlee.com` 루트(기본 `index.html`/iframe이 있는 위치)를 백업합니다.
3. `work/kimandlee-renewal/` 안의 **`index.html`, `styles.css`, `script.js`, `assets/`** 를 웹 루트에 업로드합니다.
4. 브라우저에서 `https://kimandlee.com` 접속 후 캐시를 지우고 확인합니다.
   - `README.md`는 업로드하지 않아도 됩니다.

### 2) GitHub Pages

1. 새 저장소(예: `kimandlee-homepage`)를 만들고 `work/kimandlee-renewal/` 내용을 push합니다.
2. 저장소 **Settings → Pages → Build and deployment → Deploy from a branch**에서 `main` / `/ (root)` 선택.
3. 발급되는 `https://<계정>.github.io/<저장소>/` 주소에서 확인하고, 필요하면 kimandlee.com 도메인을 연결합니다.
   (도메인 연결 시 루트에 `CNAME` 파일 `kimandlee.com` 추가)

## 반영한 실제 정보 (2026-12-21 확인)

- 상호 **김앤리사과** · 대표 **이기순** · 사업자등록번호 **655-96-00157**
- 주소 **경기도 포천시 신북면 계류리 144-1**
- 전화·문자 **010-9497-2469** (2023 사과즙 안내문·스마트스토어 상품 상세·11번가 A/S 안내 기준. 옛 현판에 적힌 011 국번의 예전 번호는 사용하지 않음)
- 이메일 **apple@kimandlee.com**
- 입금 계좌 **농협 0119497246919 (예금자 이기순)** — 2023 사과즙 안내문·스토어 상품 상세 공개 정보
- 스마트스토어: `https://smartstore.naver.com/kimandlee`
  - 부사 5kg `13934389906` — 28,000원 (배송비 5,000원)
  - 부사 10kg `13932135957` — 54,000원 (배송비 5,000원)
  - 사과즙 120ml×50봉 `372963180` — 35,500원 (무료배송, 10개 이상 10% 할인)
  - 스토어의 '최대할인가'(멤버십·쿠폰 적용가)는 표시하지 않고 판매가만 사용
- 11번가: 스토어 `https://shop.11st.co.kr/stores/397497` (2026-12-31 확인)
  - 가정용 부사 5kg `9811669328` — 28,000원 (배송비 5,000원)
  - 가정용 부사 10kg `9872144330` — 54,000원 (배송비 5,000원) (2026-12-30 신규 등록, 기존 `9814117869`는 판매중지)
  - 선물용 부사 5kg `9872109818` — 2026-12-31 진두님 승인으로 48,000원·무료배송으로 안내 (스토어 판매가·배송비 변경은 별도 진행)
  - 사과즙 50봉 `1851349760` — 35,000원 (2026-12-30 판매 재개)
- G마켓 미니샵: `https://minishop.gmarket.co.kr/kimandlee` (2026-12-31 다시 확인)
  - 부사 5kg `4927082280` — 28,000원 (배송비 5,000원)
  - 부사 10kg `4928415817` — 54,000원 (배송비 5,000원)
  - 선물용 부사 5kg `4955380090` — 48,000원·무료배송으로 안내 (2026-12-30 등록, 스토어 판매가·배송비 변경은 별도 진행)
- 옥션 스토어: `https://stores.auction.co.kr/kimnadlee` (2026-12-31 다시 확인)
  - 부사 5kg `F734885150` — 28,000원 (배송비 5,000원)
  - 부사 10kg `F735791212` — 54,000원 (배송비 5,000원)
  - 선물용 부사 5kg `F761793613` — 48,000원·무료배송으로 안내 (2026-12-30 등록, 스토어 판매가·배송비 변경은 별도 진행)
  - G마켓·옥션 판매자정보: 상호 김앤리사과 · 대표 이기순 · 사업자등록번호 655-96-00157 · apple@kimandlee.com
- 제조·인증: 스마트스토어 상품 정보의 GAP 인증, HACCP 인증번호 2016-274, 유기농업 기능사, 당도 15 브릭스 이상, 11월 중순 수확(만생종)
- 사과즙: 포천사과연구회 회원 공장 '애플빌'(HACCP) 저온살균, 100% 사과즙, 250g≈120ml, 1봉 66kcal
- 선물용 부사 5kg(`#gift`): 19개(19과) 구성, 5kg 상자에 원하시는 개수(과수)로 맞춰 포장해 드립니다(2026-12-31 대표 확인)

## 업로드 전 진두님/대표님께 확인하면 좋은 항목

1. **~~'착색제 없이' 문구~~ → 2026-12-24 정비: 제거** — 드라이브 자료에서 직접 확인된 것은 '제초제 미사용 · 수확 30일 전 농약 중단'뿐이라, '붉은빛은 햇빛이 냅니다'로 바꿨고 '잔류 농약이 없으니/걱정 없이', '친환경 재배', '무첨가', '몸에 좋은' 같은 단정·오인 우려 표현도 사실 중심 표현으로 다듬었습니다. 실제 재배·가공 방식과 다른 점이 있으면 알려 주세요. → **2027-01-01 정정**: 진두님이 "26년부터 제초제 안 치는 게 너무 힘들어. 제초제 치는 거 인정해."라고 직접 확인해, 제목·히어로·푸터·본문의 현재형 '제초제 없이/사용하지 않고' 문구는 '정성껏 키운' 등으로 빼고, 재배 원칙 카드와 인용문에 `2009~2025년 제초제 없이 → 2026년부터 예초 기본, 필요시 최소한의 제초 관리 병행(GAP 기준)`으로 사실을 적었습니다. 2016년 YES 인증의 '제초제 무살포'와 옛 블로그 기록은 과거 사실이라 그대로 둡니다.
2. **면적·수목 수** — 7,490㎡는 기존 정리 자료 기준, 360여 그루는 소책자 기준입니다. 최신 실측이 다르면 수정하세요.
3. **홍로** — 현재 스토어에 없어 가격 없이 '추석 시즌 문의'로만 안내했습니다. 시즌 가격·오픈 시점이 정해지면 상품 카드로 바꿀 수 있습니다.
4. **전화번호** — 사업용 번호가 010-9497-2469가 맞는지 최종 확인(진두님 개인 번호 010-5279-2469와 별개).
5. **HACCP 인증번호 2016-274 / 11번가·스토어의 GAP 인증번호** — 스토어 등록 정보 기준입니다. 최신 인증서와 대조해 주세요.
6. **당도 15 브릭스 이상** — 스마트스토어 상품 정보 기준입니다. 해마다 실제 측정값이 다르거나 선별 기준이 바뀌면 문구를 조정하세요.
7. **한국관광공사 사진 3장의 공공누리 세부 유형** — 공공데이터포털 TourAPI 인증키가 있으면 `detailImage2`의 `cpyrhtDivCd`로 제1유형/제3유형을 확인할 수 있습니다. 현재는 두 유형 모두에 유효한 '원본 그대로 사용 + 출처표시'로 두었습니다.
