# SO-101 자율 GRASP → LIFT/HOLD 공유용 데모

이 폴더 전체만 공유하세요. 원래 C:\PBR 프로젝트, pre_version, 과거 학습 로그, replay buffer는 필요하지 않습니다. 저장된 V18 LSTM GRASP 모델과 V24 selected15k SAC + 기존 HOLD-only wrist guard를 사용합니다. 모델 학습은 하지 않습니다.

## 친구 PC에서 처음 실행

1. ZIP을 **완전히 압축 해제**합니다. ZIP 내부에서 실행하지 마세요.
2. Windows 64bit용 **Python 3.12**를 설치합니다. Python Launcher도 포함해야 합니다.
3. `INSTALL.bat`를 한 번 실행합니다. 인터넷을 통해 필요한 Python 패키지를 설치하므로 시간과 디스크 공간이 필요합니다.
4. 설치가 끝나면 `RUN_DEMO.bat`를 실행합니다.

설치 프로그램은 이 폴더 안에 `.venv`를 만듭니다. 원래 프로젝트나 PC의 기존 Python 환경은 수정하지 않습니다. 이 압축파일 자체에 Python과 라이브러리가 포함되어 있는 것은 아닙니다.

검증된 환경은 Windows x64 / Python 3.12.9 / requirements.txt의 버전입니다. 다른 PC의 그래픽 드라이버, OpenGL 지원, 네트워크·설치 정책에 따라 추가 조치가 필요할 수 있습니다. 모든 OS/PC에서 테스트한 배포판은 아닙니다.

## 사용법

- 기본: GUI가 열리고 nominal 조건에서 V18 GRASP → V24 LIFT/HOLD를 자동 재생합니다.
- `Space`: 일시정지/재개
- `R`: 동일 조건을 처음부터 다시 재생
- 창의 X: 종료
- 성공 후에는 마지막 상태를 정지해 보여줍니다.
- 마우스로 카메라를 회전·확대할 수 있습니다. GUI는 별도 렌더링 model/data를 사용하므로 마우스 힘·UI 조작으로 실제 정책의 물리 상태를 바꾸지 않습니다.

터미널에서 조건을 고를 수도 있습니다.

```powershell
.\.venv\Scripts\python.exe run_demo.py --condition nominal
.\.venv\Scripts\python.exe run_demo.py --condition cube_x_plus_1mm
.\.venv\Scripts\python.exe run_demo.py --speed 0.5
```

원래 metadata의 8개 고정 조건:

`nominal`, `cube_x_minus_1mm`, `arm_vector_2_plus`, `cube_yaw_-0p5deg`, `cube_y_minus_1mm`, `cube_x_plus_1mm`, `cube_yaw_-1p0deg`, `arm_vector_1_plus`.

화면 없이 동일 제어기를 점검하려면 `run_demo.py --headless`를 사용합니다. 결과는 이 폴더 안 `logs/v18_v24_viewer/`에 생깁니다. 반복 재생은 고정된 조건의 재현이며 독립적인 일반화 성공률이 아닙니다.

## 포함 파일

| 항목 | 용도 |
|---|---|
| `RUN_DEMO.bat`, `run_demo.py` | 최종 GUI 실행 진입점 |
| `INSTALL.bat`, `requirements.txt` | 최초 가상환경·라이브러리 설치 |
| `models/` | 가중치가 바뀌지 않은 V18 GRASP, V24 SAC 모델 2개와 실행 metadata |
| `SO101/` | 실제 XML에서 참조하는 원본 visual mesh와 CoACD compound collision assets |
| `config/` | 기존 정규화 통계·pregrasp 설정·guard 설정·환경 생성에 필요한 snapshot bank |
| `runtime/` | 실행에 필요한 Python 모듈. 일부 이름에 과거 버전/train/eval이 있지만 공통 함수를 import하기 위한 내부 코드입니다. **이 안의 파일을 직접 실행하지 마세요.** |
| `bundle_provenance.json`, `verification.json`, `file_manifest.json` | 원본 가중치·자산 해시, 경로 이전 및 결과 검증 기록, 배포 파일 목록 |

원본의 큰 학습 데이터 대신 저장된 정규화 배열만 추출했습니다. 정규화를 다시 계산하지 않았습니다. snapshot bank는 기존 환경 생성의 호환성을 위해 보존했으며 자율 시연 중 teacher-created grasp 상태를 불러오거나 teacher action을 재생하지 않습니다.

## 검증 범위와 한계

현재 성공은 **이미 물체 앞에 있는 고정 pregrasp 자세**에서 시작합니다. 임의의 시작 관절각에서 물체를 찾아 접근하는 단계, 임의 위치·크기의 물체, 실제 로봇 하드웨어 제어까지 지원하는 것은 아닙니다.

성공 판정은 기존과 동일합니다: 5cm 이상 상승, 바닥 접촉 해제, 양쪽 접촉, 상대 위치 오차 10mm 이내, strict joint validity를 연속 150 RL step 유지. 일시적인 관절 위반은 counter를 초기화하며 허용치를 완화하지 않았습니다.

이 패키지는 원본 가중치·제어 수식·물리 자산을 유지하고 파일 경로와 공유용 metadata만 정리했습니다. 한글 경로의 Windows 파일 로딩 문제를 피하려고 Python이 동일한 XML/STL 바이트를 읽어 MuJoCo의 가상 파일시스템으로 전달합니다. 물리 자산 내용과 수치는 변경하지 않았습니다. 라이브러리·하드웨어 차이에 따라 수치 결과가 달라질 수 있습니다. 로봇 모델·mesh의 출처 정보는 SO101/README.md 및 XML 주석을 함께 보관합니다.

설치 버전 공개 배포 정보: [MuJoCo](https://pypi.org/project/mujoco/3.12.0/), [PyTorch](https://pypi.org/project/torch/2.13.0/), [SB3](https://pypi.org/project/stable-baselines3/2.9.0/).
