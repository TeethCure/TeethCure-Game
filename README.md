<div align="center">

<img src="./assets/readme/teethcure-mascot.png" width="160" alt="티스큐어 캐릭터" />

# TeethCure · 티스큐어

### 양치를 통해 티스티스별을 구하자!

**아이들의 양치 시간을 모험으로 바꾸는 에듀테인먼트 Android 앱**

[프로젝트 발표자료](https://canva.link/1ywixtqacow0k8b) · [서비스 흐름](#서비스-흐름) · [핵심 기능](#핵심-기능) · [기술 구조](#기술-구조)

</div>

---

## 프로젝트 소개

TeethCure는 카메라 기반의 손·얼굴 인식에 캐릭터와 게임을 결합해, 아이가 양치에 즐겁게 참여하도록 돕는 서비스입니다. 화면 속 가이드를 따라 양치하면 오염된 캐릭터를 정화하고, 구한 캐릭터를 모으며 티스티스별을 여행합니다.

양치가 끝난 뒤에는 물 뱉기 안내, 캐릭터와 사진 찍기, 캘린더 기록까지 이어집니다. 매일의 작은 성취를 눈으로 확인하면서 다음 양치에도 참여할 동기를 만드는 것이 목표입니다.

| 기획의 출발점 | 서비스에서의 접근 |
| --- | --- |
| 아이에게 양치가 지루하고 번거로운 활동으로 느껴짐 | 티스티스별을 구하는 이야기와 양치 게임 |
| 양치를 계속할 동기가 필요함 | 캐릭터 정화·수집과 시각적 보상 |
| 아이가 양치 순서를 따라가기 어려움 | 화면 속 양치 가이드와 물 뱉기 안내 |
| 일상의 양치 경험을 돌아보고 싶음 | 프로필별 기록, 사진, 캘린더 |

## 서비스 흐름

![모험 선택, 양치 게임, 캐릭터 구출, 기록 쌓기로 이어지는 티스큐어 서비스 여정](./assets/readme/service-journey.png)

아이 프로필을 선택한 뒤 모험을 시작합니다. 양치 가이드와 물 뱉기 안내를 따라 미션을 마무리하고, 캐릭터 보상과 사진·캘린더 기록으로 성취를 남깁니다.

## 핵심 기능

### 1. 티스티스별을 여행하는 양치 게임

양치를 현실의 행동과 연결된 게임 미션으로 구성했습니다. 사용자는 월드맵에서 모험할 지역과 캐릭터를 살펴보고, 양치를 통해 캐릭터를 정화합니다.

<p align="center">
  <img src="./assets/readme/world-map.png" width="540" alt="티스티스별의 여러 지역을 표현한 월드맵 원화" />
</p>

거품, 과일, 수정, 구름, 치과 도시를 테마로 한 지역과 개성 있는 캐릭터가 모험의 배경이 됩니다.

### 2. 카메라로 인식하는 양치 동작

별도의 전용 센서 없이 Android 기기의 카메라로 손과 얼굴의 랜드마크를 추적합니다. 칫솔을 쥔 손의 형태와 입 주변 움직임을 추정하고, 양치 동작을 게임 진행에 반영합니다.

- **CameraX**로 카메라 프레임 수신
- **MediaPipe Hand / Face Landmarker**로 손·얼굴 좌표 추출
- 손가락 끝·관절과 손목 사이 거리로 쥔 손 형태 추정
- 입 중심과 손의 상대 위치, 프레임 간 움직임으로 양치 동작 분석

현재 구현은 손·얼굴 좌표를 이용한 동작 추정 방식입니다. 실제 치아의 청결도나 모든 치아 면의 양치 여부를 판정하지는 않습니다.

### 3. 캐릭터 정화와 수집 보상

양치 결과를 캐릭터의 변화로 보여줍니다. 오염된 모습과 정화된 모습을 연결해 아이가 자신의 행동에 따른 변화를 확인하도록 구성했습니다. 획득한 캐릭터는 컬렉션에서 살펴볼 수 있습니다.

<table>
  <tr>
    <th>정화 전</th>
    <th>정화 후</th>
  </tr>
  <tr>
    <td align="center"><img src="./assets/readme/character-before.png" width="220" alt="정화 전 캐릭터 원화" /></td>
    <td align="center"><img src="./assets/readme/character-after.png" width="220" alt="정화 후 캐릭터 원화" /></td>
  </tr>
</table>

### 4. 양치 가이드와 물 뱉기 안내

양치 중에는 화면 속 가이드와 진행 상태를 확인할 수 있습니다. 양치 이후에는 물 뱉기 안내를 연결해 마무리 행동까지 따라가도록 돕습니다.

<p align="center">
  <img src="./assets/readme/gargle-guide.png" width="180" alt="양치 후 물 뱉기 안내에 사용하는 캐릭터 일러스트" />
</p>

### 5. 얼굴을 따라 움직이는 필터와 사진

얼굴 랜드마크를 기준으로 필터의 위치·크기·회전을 보정합니다. Compose Canvas의 파티클 효과와 함께 게임의 시각적 반응을 제공하고, 양치 후에는 캐릭터와 기념사진을 찍을 수 있습니다.

### 6. 프로필별 사진과 양치 기록

아이 프로필별로 양치 기록과 사진을 관리합니다. 사진을 갤러리와 캘린더에서 확인하며, 하루하루의 양치 경험을 모아 볼 수 있습니다.

> 위 이미지는 저장소에 포함된 프로젝트 원화입니다. 실제 앱 화면 캡처와는 구분해 소개합니다.

## 주요 화면 구성

| 화면 | 사용자가 하는 일 |
| --- | --- |
| 회원가입 · 로그인 | 계정을 만들고 서비스에 로그인 |
| 프로필 선택 | 양치할 아이의 프로필을 생성·선택 |
| 홈 · 월드맵 | 양치를 시작하고 지역별 모험 확인 |
| 양치 | 카메라와 가이드를 보며 양치 미션 진행 |
| 물 뱉기 · 결과 | 마무리 안내를 따르고 양치 결과 확인 |
| 캐릭터 컬렉션 | 획득한 캐릭터와 수집 상태 확인 |
| 캐릭터 사진 · 갤러리 · 캘린더 | 사진을 남기고 날짜별 기록 확인 |

## 기술 구조

```mermaid
flowchart LR
    subgraph APP[Android 앱]
        CAMERA[CameraX] --> VISION[MediaPipe 손 · 얼굴 랜드마크]
        VISION --> ANALYZER[양치 동작 분석]
        ANALYZER --> UI[Jetpack Compose 게임 · 가이드]
        VISION --> FILTER[얼굴 필터 · Canvas 파티클]
        FILTER --> UI
        PHOTO[사진 촬영 · 갤러리 · 캘린더]
        UI --> PHOTO
        API[API Repository]
        UI --> API
        PHOTO --> API
    end
    API <-->|REST API · JWT| SERVER[Spring Boot]
    SERVER --> AUTH[계정 · 인증]
    SERVER --> PROFILE[프로필 · 양치 기록 · 사진]
    SERVER --> WORLD[지역 · 캐릭터 · 획득 상태]
    AUTH --> DB[(MySQL)]
    PROFILE --> DB
    WORLD --> DB
    PROFILE --> FILES[사진 파일 저장소]
```

카메라 프레임의 랜드마크 추론과 양치 동작 분석은 앱에서 수행합니다. 백엔드는 계정 인증, 프로필, 양치 기록, 지역·캐릭터 정보와 사진 업로드·조회를 담당합니다.

### 주요 구현 위치

| 영역 | 코드 |
| --- | --- |
| 앱 화면과 사용자 흐름 | [TeethCureApp.kt](./teeth-cure/frontend/app/src/main/java/com/teethcure/demo/TeethCureApp.kt) |
| 상태와 양치 세션 관리 | [TeethCureViewModel.kt](./teeth-cure/frontend/app/src/main/java/com/teethcure/demo/TeethCureViewModel.kt) |
| 카메라 기반 손·얼굴 추적 | [HandMouthTracker.kt](./teeth-cure/frontend/app/src/main/java/com/teethcure/demo/tracker/HandMouthTracker.kt) |
| 손 형태·움직임·양치 구역 분석 | [BrushingAnalyzer.kt](./teeth-cure/frontend/app/src/main/java/com/teethcure/demo/brushing/BrushingAnalyzer.kt) |
| 양치 가이드 | [guide](./teeth-cure/frontend/app/src/main/java/com/teethcure/demo/guide) |
| 사진 촬영과 API 연동 | [photo](./teeth-cure/frontend/app/src/main/java/com/teethcure/demo/photo) |
| 백엔드 API와 도메인 | [backend](./teeth-cure/backend/src/main/java/com/example/backend) |

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Android | Kotlin, Jetpack Compose, ViewModel, Navigation Compose |
| 카메라 · Vision | CameraX, MediaPipe Tasks Vision |
| 이미지 · 시각 효과 | Coil, Compose Canvas |
| Backend | Java 21, Spring Boot, Spring Data JPA, Bean Validation |
| 인증 | JWT · JJWT |
| Database | MySQL, Flyway |
| 모니터링 연동 | Spring Boot Actuator, Micrometer Prometheus |
| 빌드 · 배포 설정 | Gradle, Docker, Docker Compose, GitLab CI · Jenkins 연동 |

## 저장소 구조

```text
.
├── README.md
├── assets/readme/            # README에서 사용하는 프로젝트 원화
├── .gitlab-ci.yml            # 기존 CI 파이프라인 설정
└── teeth-cure/
    ├── frontend/            # Kotlin · Jetpack Compose Android 앱
    │   ├── app/             # 화면, 상태 관리, 카메라, 양치 분석
    │   └── assets/          # 캐릭터, 월드맵, 안내 이미지, Vision 모델
    ├── backend/             # Spring Boot API 서버
    │   ├── src/main/java/   # 계정, 인증, 프로필, 양치, 지역·캐릭터
    │   └── src/main/resources/db/migration/
    │                       # Flyway 데이터베이스 마이그레이션
    └── exec/                # 포팅 매뉴얼과 프로젝트 전달 자료
```

## 프로젝트 문서

- [서비스 발표자료](https://canva.link/1ywixtqacow0k8b)
- [Android 포팅 매뉴얼](./teeth-cure/exec/FE_PORTING_MANUAL.md)
- [Backend 포팅 매뉴얼](./teeth-cure/exec/BE_PORTING_MANUAL.md)
- [데이터베이스 테이블 구조](./teeth-cure/exec/backup_teeth-cure-db.sql)

## 💁‍♂️ 프로젝트 팀원

**팀 매직포스 · 14기 대전 특화 프로젝트 B208**

| **AI/BE** | **AI/FE** | **PM/AI** | **FE** | **BE/Infra** | **FE/DA** |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="https://github.com/JeongSeong.png?size=120" width="100" height="100" alt="정성윤 프로필" /> | <img src="https://github.com/Dae12-Han.png?size=120" width="100" height="100" alt="김소원 프로필" /> | <img src="https://github.com/noachilles.png?size=120" width="100" height="100" alt="김은주 프로필" /> | <img src="https://github.com/SonGyuBeom.png?size=120" width="100" height="100" alt="손규범 프로필" /> | <img src="https://github.com/SeoYeonLee12.png?size=120" width="100" height="100" alt="이서연 프로필" /> | <img src="https://github.com/gahuily.png?size=120" width="100" height="100" alt="한가희 프로필" /> |
| [정성윤](https://github.com/JeongSeong) | [김소원](https://github.com/Dae12-Han) | [김은주](https://github.com/noachilles) | [손규범](https://github.com/SonGyuBeom) | [이서연](https://github.com/SeoYeonLee12) | [한가희](https://github.com/gahuily) |

아이들의 안전한 티스티스별 모험을 돕습니다.
