<div align="center">

# 🥗 ASAK Workspace

**키오스크 · 관리자 · 백엔드 · 문서 · AI 도구를 함께 여는 통합 작업공간**

![Apps](https://img.shields.io/badge/Apps-Kiosk_%C2%B7_Admin-84CC16?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![Docs](https://img.shields.io/badge/Docs-Product_Bible-2563EB?style=flat-square)
![Repos](https://img.shields.io/badge/Repositories-5-111827?style=flat-square&logo=git&logoColor=white)

[프로젝트](#-프로젝트) · [시작 위치](#-어디부터-보나) · [Git](#-git) · [Agent Kit](#-asak-agent-kit)

</div>

---

여러 ASAK 프로젝트를 한곳에서 여는 **작업공간**입니다. Cursor에서는 **`ASAK.code-workspace`** 를 여세요. Source Control에 다섯 독립 저장소가 각각 보입니다.

## 🧩 프로젝트

| 폴더 | 역할 | 원격 |
| --- | --- | --- |
| `ASAK` | 중앙 문서 + 데이터 | [`hagenie128/ASAK`](https://github.com/hagenie128/ASAK) |
| `ASAK-Kiosk` | 주문 키오스크 | [`hagenie128/ASAK-Kiosk`](https://github.com/hagenie128/ASAK-Kiosk) |
| `ASAK-Admin` | 관리자 | [`hagenie128/ASAK_Admin`](https://github.com/hagenie128/ASAK_Admin) |
| `ASAK-back` | 백엔드 | [`nayeon0828/ASAK-backend`](https://github.com/nayeon0828/ASAK-backend) |
| `ASAK-skill` | 에이전트 스킬·설치 패키지 | [`hagenie128/ASAK-skill`](https://github.com/hagenie128/ASAK-skill) |

## 🧭 어디부터 보나

| 목적 | 경로 |
| --- | --- |
| **문서 시작 (단일 입구)** | [`ASAK/docs/START_HERE.md`](ASAK/docs/START_HERE.md) |
| **구현 현실** | [`ASAK/docs/wiki/current-status-baseline.md`](ASAK/docs/wiki/current-status-baseline.md) |
| **WBS / 할 일** | [`ASAK/docs/wiki/wbs.md`](ASAK/docs/wiki/wbs.md) · [`wbs-status-notes.md`](ASAK/docs/wiki/wbs-status-notes.md) |
| UI 화면 매핑 (Figma↔코드) | [`ui-index.md`](ui-index.md) |
| 중앙 문서 허브 | [`ASAK/docs/README.md`](ASAK/docs/README.md) · [`ASAK/PROJECT_HUB.md`](ASAK/PROJECT_HUB.md) |
| 구현 맵 | [`ASAK/docs/planning/current-implementation-map-2026-07-16.md`](ASAK/docs/planning/current-implementation-map-2026-07-16.md) |
| 앱 구현 허브 | [`ASAK/docs/planning/app-implementation-hub.md`](ASAK/docs/planning/app-implementation-hub.md) |
| Kiosk 계획·구조 | [`ASAK-Kiosk/IMPLEMENTATION_PLAN.md`](ASAK-Kiosk/IMPLEMENTATION_PLAN.md) · [`STRUCTURE_GUIDE`](ASAK-Kiosk/src/STRUCTURE_GUIDE.md) |
| Admin 구조·데이터 소스 | [`ASAK-Admin/src/STRUCTURE_GUIDE.md`](ASAK-Admin/src/STRUCTURE_GUIDE.md) |
| Backend 계획 | [`ASAK-back/IMPLEMENTATION_PLAN.md`](ASAK-back/IMPLEMENTATION_PLAN.md) |
| Figma·디자인 자료 | [`ASAK/docs/design/README.md`](ASAK/docs/design/README.md) |
| Bruno API | [`ASAK-back/api/`](ASAK-back/api/) |
| Android PWA 전체화면 | [`ASAK/docs/operations/setup/android-pwa-fullscreen.md`](ASAK/docs/operations/setup/android-pwa-fullscreen.md) |

정책 정본은 `ASAK/docs/product_bible/` ([안내](ASAK/docs/product_bible/README.md))입니다. 과거 자료는 각 문서의 `HISTORY` 표기와 Git 이력으로 구분하며 실행 기준으로 사용하지 마세요.

## 🌿 Git

상위 `ASAK-workspace`는 `.gitmodules`로 다섯 독립 저장소를 gitlink합니다. **코드 변경은 하위 폴더에서** 커밋·푸시하세요.

```powershell
cd C:\ASAK-workspace\ASAK-Kiosk   # 또는 Admin / back / ASAK
git status
git add .
git commit -m "your message"
git push
```

워크스페이스 메타(README, ui-index, submodule SHA)만 루트에서 커밋합니다.

## 🤖 ASAK Agent Kit

에이전트 스킬·설치 패키지는 독립 저장소인 **`ASAK-skill/`** 에서 관리합니다.

| 목적 | 경로 |
| --- | --- |
| 시작 | [`ASAK-skill/README.md`](ASAK-skill/README.md) · [`ASAK-skill/docs/START_HERE.md`](ASAK-skill/docs/START_HERE.md) |
| 스킬 원본 | `ASAK-skill/sources/skills/` |
| 도구별 패키지 | `ASAK-skill/packages/` |
| 설치기 | `ASAK-skill/installers/install-asak.cmd` |
| 동기화 | `ASAK-skill/scripts/sync-skills.ps1` |
