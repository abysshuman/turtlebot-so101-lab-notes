# SO-101 MuJoCo 학습 코드

자료 출처는 이 프로젝트의 「로봇팔 모델 강화학습」 연구 노트입니다. 파일에는 기록에 남은 명령, 출력 예시와 코드가 원문 순서대로 들어 있습니다.

여러 환경의 예시가 섞여 있으므로 웹페이지의 설치·실행 순서에 따라 필요한 명령을 고르세요. 개인 경로와 장비 식별값은 예시로 바꿨습니다.

## Python 환경 확인

### 원문 블록 1

~~~~text
cd C:\PBR
.\.venv\Scripts\Activate.ps1
~~~~

### 원문 블록 2

~~~~text
(.venv) PS C:\PBR> <=== 이렇게 뜨면 됨
~~~~

### 원문 블록 3

~~~~text
python -c "import mujoco, gymnasium, stable_baselines3; print('OK')"
~~~~

## 모델 검사와 장면 구성

### 원문 블록 4

~~~~text
inspect_so101.py
~~~~

### inspect_so101.py

~~~~text
from pathlib import Path
import mujoco


MODEL_PATH = (
    Path(__file__).parent
    / "SO-ARM100"
    / "Simulation"
    / "SO101"
    / "scene.xml"
)

model = mujoco.MjModel.from_xml_path(str(MODEL_PATH))

print("MODEL:", MODEL_PATH)
print()
print("nq =", model.nq)
print("nv =", model.nv)
print("nu =", model.nu)

print("\n=== JOINTS ===")
for i in range(model.njnt):
    name = mujoco.mj_id2name(
        model,
        mujoco.mjtObj.mjOBJ_JOINT,
        i
    )

    print(
        i,
        name,
        "range =",
        model.jnt_range[i]
    )

print("\n=== ACTUATORS ===")
for i in range(model.nu):
    name = mujoco.mj_id2name(
        model,
        mujoco.mjtObj.mjOBJ_ACTUATOR,
        i
    )

    print(
        i,
        name,
        "ctrlrange =",
        model.actuator_ctrlrange[i]
    )

print("\n=== SITES ===")
for i in range(model.nsite):
    name = mujoco.mj_id2name(
        model,
        mujoco.mjtObj.mjOBJ_SITE,
        i
    )

    print(i, name)
~~~~

### 원문 블록 6

~~~~text
shoulder_pan   -1.91986 ~  1.91986
shoulder_lift  -1.74533 ~  1.74533
elbow_flex     -1.69    ~  1.69
wrist_flex     -1.65806 ~  1.65806
wrist_roll     -2.74385 ~  2.84121
gripper        -0.17453 ~  1.74533
~~~~

### 원문 블록 7

~~~~text
gripperframe
~~~~

### 원문 블록 8

~~~~text
cd C:\PBR

New-Item -ItemType Directory -Force C:\PBR\rl

Copy-Item `
    -Recurse `
    -Force `
    C:\PBR\SO-ARM100\Simulation\SO101 `
    C:\PBR\rl\SO101
~~~~

### 원문 블록 9

~~~~text
C:\PBR
│
├─ .venv
├─ SO-ARM100
├─ inspect_so101.py
│
└─ rl
   └─ SO101
      ├─ assets
      ├─ scene.xml
      ├─ so101_new_calib.xml
      ├─ so101_new_calib.urdf
      └─ ...
~~~~

### 원문 블록 10

~~~~text
lift_scene.xml
~~~~

### lift_scene.xml

~~~~text
<mujoco model="so101_lift">

    <include file="so101_new_calib.xml"/>

    <option
        timestep="0.002"
        gravity="0 0 -9.81"
    />

    <visual>
        <headlight
            diffuse="0.8 0.8 0.8"
            ambient="0.4 0.4 0.4"
        />

        <global
            azimuth="140"
            elevation="-25"
        />
    </visual>

    <worldbody>

        <light
            pos="0 0 3"
            dir="0 0 -1"
            directional="true"
        />

        <geom
            name="floor"
            type="plane"
            pos="0 0 0"
            size="2 2 0.1"
            rgba="0.3 0.3 0.3 1"
        />

        <body
            name="cube"
            pos="0.22 0.00 0.020"
        >

            <freejoint name="cube_joint"/>

            <geom
                name="cube_geom"
                type="box"
                size="0.025 0.015 0.020"
                mass="0.03"
                friction="1.0 0.05 0.001"
                rgba="1 0 0 1"
            />

        </body>

    </worldbody>

</mujoco>
~~~~

### 원문 블록 12

~~~~text
size="0.025 0.015 0.020"
~~~~

### view_lift_scene.py

~~~~text
from pathlib import Path
import time

import mujoco
import mujoco.viewer


MODEL_PATH = Path(
    r"C:\PBR\rl\SO101\lift_scene.xml"
)

model = mujoco.MjModel.from_xml_path(
    str(MODEL_PATH)
)

data = mujoco.MjData(model)


cube_body_id = mujoco.mj_name2id(
    model,
    mujoco.mjtObj.mjOBJ_BODY,
    "cube",
)


print("XML 로드 성공")
print("cube body ID:", cube_body_id)


mujoco.mj_forward(
    model,
    data
)


print(
    "초기 cube 위치:",
    data.xpos[cube_body_id]
)


with mujoco.viewer.launch_passive(
    model,
    data,
    show_left_ui=True,
    show_right_ui=True,
) as viewer:

    viewer.cam.lookat[:] = [
        0.10,
        0.00,
        0.10,
    ]

    viewer.cam.distance = 0.65
    viewer.cam.azimuth = 140
    viewer.cam.elevation = -25

    while viewer.is_running():

        mujoco.mj_step(
            model,
            data
        )

        viewer.sync()

        time.sleep(
            model.opt.timestep
        )
~~~~

### 원문 블록 14

~~~~text
cd C:\PBR\rl
python view_lift_scene.py
~~~~

## 관절·그리퍼·수동 조종

### all_joint_test.py

~~~~text
from pathlib import Path
import time

import mujoco
import mujoco.viewer


MODEL_PATH = (
    Path(__file__).parent
    / "SO101"
    / "lift_scene.xml"
)

model = mujoco.MjModel.from_xml_path(str(MODEL_PATH))
data = mujoco.MjData(model)


ACTUATORS = [
    "shoulder_pan",
    "shoulder_lift",
    "elbow_flex",
    "wrist_flex",
    "wrist_roll",
    "gripper",
]


actuator_ids = {}

print("=== ACTUATOR 정보 ===")

for name in ACTUATORS:

    actuator_id = mujoco.mj_name2id(
        model,
        mujoco.mjtObj.mjOBJ_ACTUATOR,
        name,
    )

    if actuator_id == -1:
        raise RuntimeError(
            f"{name} actuator를 찾지 못했습니다."
        )

    actuator_ids[name] = actuator_id

    print(
        name,
        "ID:",
        actuator_id,
        "range:",
        model.actuator_ctrlrange[actuator_id],
    )


data.ctrl[:] = 0.0


with mujoco.viewer.launch_passive(
    model,
    data,
    show_left_ui=True,
    show_right_ui=True,
) as viewer:

    for name in ACTUATORS:

        if not viewer.is_running():
            break

        print()
        print("========================")
        print("현재 테스트:", name)
        print("========================")

        actuator_id = actuator_ids[name]

        # 해당 관절의 control range
        low = model.actuator_ctrlrange[
            actuator_id, 0
        ]

        high = model.actuator_ctrlrange[
            actuator_id, 1
        ]

        # 너무 끝까지 움직이지 않고
        # 중간 정도만 사용
        test_positive = high * 0.3
        test_negative = low * 0.3

        # ---------------------
        # 중앙
        # ---------------------
        print(name, "-> 0")

        data.ctrl[actuator_id] = 0.0

        start = time.time()

        while (
            viewer.is_running()
            and time.time() - start < 2
        ):

            mujoco.mj_step(model, data)
            viewer.sync()

            time.sleep(model.opt.timestep)

        # ---------------------
        # + 방향
        # ---------------------
        print(name, "->", test_positive)

        data.ctrl[actuator_id] = test_positive

        start = time.time()

        while (
            viewer.is_running()
            and time.time() - start < 2
        ):

            mujoco.mj_step(model, data)
            viewer.sync()

            time.sleep(model.opt.timestep)

        # ---------------------
        # - 방향
        # ---------------------
        print(name, "->", test_negative)

        data.ctrl[actuator_id] = test_negative

        start = time.time()

        while (
            viewer.is_running()
            and time.time() - start < 2
        ):

            mujoco.mj_step(model, data)
            viewer.sync()

            time.sleep(model.opt.timestep)

        # 다시 0
        data.ctrl[actuator_id] = 0.0


    print()
    print("모든 actuator 테스트 완료")

    while viewer.is_running():

        mujoco.mj_step(model, data)
        viewer.sync()

        time.sleep(model.opt.timestep)
~~~~

### 원문 블록 16

~~~~text
python all_joint_test.py
~~~~

### 원문 블록 17

~~~~text
shoulder_pan
shoulder_lift
elbow_flex
wrist_flex
wrist_roll
gripper
~~~~

### gripper_test.py

~~~~text
from pathlib import Path
import time

import mujoco
import mujoco.viewer


MODEL_PATH = (
    Path(__file__).parent
    / "SO101"
    / "lift_scene.xml"
)

model = mujoco.MjModel.from_xml_path(str(MODEL_PATH))
data = mujoco.MjData(model)


gripper_id = mujoco.mj_name2id(
    model,
    mujoco.mjtObj.mjOBJ_ACTUATOR,
    "gripper",
)

if gripper_id == -1:
    raise RuntimeError(
        "gripper actuator를 찾지 못했습니다."
    )


low = model.actuator_ctrlrange[
    gripper_id, 0
]

high = model.actuator_ctrlrange[
    gripper_id, 1
]


print("gripper actuator ID:", gripper_id)
print("gripper control range:")
print("LOW :", low)
print("HIGH:", high)


data.ctrl[:] = 0.0


with mujoco.viewer.launch_passive(
    model,
    data,
    show_left_ui=True,
    show_right_ui=True,
) as viewer:

    start_time = time.time()

    while viewer.is_running():

        elapsed = (
            time.time() - start_time
        ) % 9.0

        # 0~3초
        if elapsed < 3:

            value = low

            print(
                "\r현재 gripper 값:",
                round(float(value), 3),
                "      ",
                end="",
            )

        # 3~6초
        elif elapsed < 6:

            value = high

            print(
                "\r현재 gripper 값:",
                round(float(value), 3),
                "      ",
                end="",
            )

        # 6~9초
        else:

            value = (
                low + high
            ) / 2

            print(
                "\r현재 gripper 값:",
                round(float(value), 3),
                "      ",
                end="",
            )

        data.ctrl[
            gripper_id
        ] = value

        mujoco.mj_step(
            model,
            data
        )

        viewer.sync()

        time.sleep(
            model.opt.timestep
        )
~~~~

### 원문 블록 19

~~~~text
python gripper_test.py
~~~~

### 원문 블록 20

~~~~text
LOW 값일 때   → 닫힘
HIGH 값일 때  → 열림
~~~~

### manual_control.py

~~~~text
from pathlib import Path
import time
import msvcrt

import mujoco
import mujoco.viewer
import numpy as np


MODEL_PATH = (
    Path(__file__).parent
    / "SO101"
    / "lift_scene.xml"
)


GRIPPER_CLOSED = -0.1745
GRIPPER_OPEN = 1.7453


ACTUATORS = [
    "shoulder_pan",
    "shoulder_lift",
    "elbow_flex",
    "wrist_flex",
    "wrist_roll",
    "gripper",
]


model = mujoco.MjModel.from_xml_path(
    str(MODEL_PATH)
)

data = mujoco.MjData(model)


# -----------------------------
# Actuator ID 찾기
# -----------------------------

actuator_ids = []

for name in ACTUATORS:

    actuator_id = mujoco.mj_name2id(
        model,
        mujoco.mjtObj.mjOBJ_ACTUATOR,
        name,
    )

    if actuator_id == -1:
        raise RuntimeError(
            f"{name} actuator를 찾지 못했습니다."
        )

    actuator_ids.append(actuator_id)


actuator_ids = np.array(
    actuator_ids,
    dtype=np.int32
)


# -----------------------------
# Cube / Gripper 위치 확인용
# -----------------------------

cube_body_id = mujoco.mj_name2id(
    model,
    mujoco.mjtObj.mjOBJ_BODY,
    "cube",
)


gripper_site_id = mujoco.mj_name2id(
    model,
    mujoco.mjtObj.mjOBJ_SITE,
    "gripperframe",
)


if cube_body_id == -1:
    raise RuntimeError("cube를 찾지 못했습니다.")


if gripper_site_id == -1:
    raise RuntimeError(
        "gripperframe을 찾지 못했습니다."
    )


# -----------------------------
# 제어 범위
# -----------------------------

ctrl_low = model.actuator_ctrlrange[
    actuator_ids, 0
]

ctrl_high = model.actuator_ctrlrange[
    actuator_ids, 1
]


# 초기 목표 각도
targets = np.zeros(
    6,
    dtype=np.float64
)

# 처음에는 gripper를 완전히 열어둠
targets[5] = GRIPPER_OPEN

data.ctrl[actuator_ids] = targets


# 현재 선택된 관절
selected = 0

# 한 번 키를 누를 때 움직이는 양
STEP = 0.05


def print_help():

    print()
    print("========================================")
    print("SO-101 수동 조종")
    print("========================================")
    print("1 : shoulder_pan")
    print("2 : shoulder_lift")
    print("3 : elbow_flex")
    print("4 : wrist_flex")
    print("5 : wrist_roll")
    print("6 : gripper")
    print()
    print("+ : 선택 관절 +방향")
    print("- : 선택 관절 -방향")
    print()
    print("O : gripper 완전히 열기")
    print("C : gripper 완전히 닫기")
    print()
    print("P : 현재 상태 출력")
    print("R : 로봇 목표값 초기화")
    print("Q : 종료")
    print("========================================")
    print()


def print_status():

    cube_pos = data.xpos[
        cube_body_id
    ].copy()

    gripper_pos = data.site_xpos[
        gripper_site_id
    ].copy()

    distance = np.linalg.norm(
        cube_pos - gripper_pos
    )

    print()
    print("------------ 현재 상태 ------------")

    for i, name in enumerate(ACTUATORS):

        marker = " <==" if i == selected else ""

        print(
            f"{i + 1}. {name:15s} "
            f"{targets[i]: .4f}"
            f"{marker}"
        )

    print()
    print(
        "Cube position:",
        np.round(cube_pos, 4)
    )

    print(
        "Gripper position:",
        np.round(gripper_pos, 4)
    )

    print(
        "Gripper-Cube distance:",
        round(float(distance), 4),
        "m"
    )

    print(
        "Cube height:",
        round(float(cube_pos[2]), 4),
        "m"
    )

    print("-----------------------------------")
    print()


print_help()


with mujoco.viewer.launch_passive(
    model,
    data,
    show_left_ui=True,
    show_right_ui=True,
) as viewer:

    viewer.cam.lookat[:] = [
        0.10,
        0.0,
        0.10,
    ]

    viewer.cam.distance = 0.65
    viewer.cam.azimuth = 140
    viewer.cam.elevation = -25

    running = True

    while viewer.is_running() and running:

        # -------------------------
        # 키보드 입력
        # -------------------------

        if msvcrt.kbhit():

            key = msvcrt.getch()

            try:
                key = key.decode(
                    "utf-8"
                ).lower()
            except:
                key = ""

            # 관절 선택
            if key in [
                "1",
                "2",
                "3",
                "4",
                "5",
                "6",
            ]:

                selected = int(key) - 1

                print(
                    "선택:",
                    ACTUATORS[selected]
                )

            # + 방향
            elif key in ["+", "="]:

                targets[selected] += STEP

                targets[selected] = np.clip(
                    targets[selected],
                    ctrl_low[selected],
                    ctrl_high[selected],
                )

                print(
                    ACTUATORS[selected],
                    "=",
                    round(
                        float(
                            targets[selected]
                        ),
                        4,
                    ),
                )

            # - 방향
            elif key == "-":

                targets[selected] -= STEP

                targets[selected] = np.clip(
                    targets[selected],
                    ctrl_low[selected],
                    ctrl_high[selected],
                )

                print(
                    ACTUATORS[selected],
                    "=",
                    round(
                        float(
                            targets[selected]
                        ),
                        4,
                    ),
                )

            # gripper OPEN
            elif key == "o":

                targets[5] = GRIPPER_OPEN

                print(
                    "GRIPPER OPEN:",
                    GRIPPER_OPEN
                )

            # gripper CLOSE
            elif key == "c":

                targets[5] = GRIPPER_CLOSED

                print(
                    "GRIPPER CLOSE:",
                    GRIPPER_CLOSED
                )

            # 상태 출력
            elif key == "p":

                print_status()

            # 초기화
            elif key == "r":

                targets[:] = 0.0

                targets[5] = (
                    GRIPPER_OPEN
                )

                print("목표값 초기화")

            # 종료
            elif key == "q":

                running = False

        # -------------------------
        # 목표값 적용
        # -------------------------

        data.ctrl[
            actuator_ids
        ] = targets

        # -------------------------
        # MuJoCo 진행
        # -------------------------

        mujoco.mj_step(
            model,
            data
        )

        viewer.sync()

        time.sleep(
            model.opt.timestep
        )
~~~~

### 원문 블록 22

~~~~text
========================================
SO-101 수동 조종
========================================
1 : shoulder_pan
2 : shoulder_lift
3 : elbow_flex
4 : wrist_flex
5 : wrist_roll
6 : gripper

+ : 선택 관절 +방향
- : 선택 관절 -방향

O : gripper 완전히 열기
C : gripper 완전히 닫기

P : 현재 상태 출력
R : 로봇 목표값 초기화
Q : 종료
========================================
~~~~

## Gymnasium 환경과 SAC 학습

### so101_env.py

~~~~text
from pathlib import Path

import gymnasium as gym
from gymnasium import spaces
import mujoco
import numpy as np


class SO101ReachEnv(gym.Env):

    metadata = {
        "render_modes": []
    }

    JOINT_NAMES = [
        "shoulder_pan",
        "shoulder_lift",
        "elbow_flex",
        "wrist_flex",
        "wrist_roll",
        "gripper",
    ]

    ACTUATOR_NAMES = [
        "shoulder_pan",
        "shoulder_lift",
        "elbow_flex",
        "wrist_flex",
        "wrist_roll",
        "gripper",
    ]

    # 우리가 직접 확인한 값
    GRIPPER_CLOSED = -0.1745
    GRIPPER_OPEN = 1.7453

    def __init__(
        self,
        randomize_cube=False,
    ):

        super().__init__()
        self.randomize_cube = randomize_cube

        # --------------------------------
        # MuJoCo 모델 로드
        # --------------------------------

        model_path = (
            Path(__file__).parent
            / "SO101"
            / "lift_scene.xml"
        )

        self.model = mujoco.MjModel.from_xml_path(
            str(model_path)
        )

        self.data = mujoco.MjData(
            self.model
        )

        # MuJoCo timestep = 0.002초라면
        # 10 step마다 RL action 하나
        #
        # 0.002 × 10 = 0.02초
        # 약 50 Hz
        self.frame_skip = 10

        self.max_steps = 250

        self.step_count = 0

        # --------------------------------
        # Joint ID 찾기
        # --------------------------------

        self.joint_ids = []

        for name in self.JOINT_NAMES:

            joint_id = mujoco.mj_name2id(
                self.model,
                mujoco.mjtObj.mjOBJ_JOINT,
                name,
            )

            if joint_id == -1:
                raise RuntimeError(
                    f"Joint를 찾지 못함: {name}"
                )

            self.joint_ids.append(
                joint_id
            )

        # qpos 위치
        self.qpos_addr = np.array([
            self.model.jnt_qposadr[j]
            for j in self.joint_ids
        ])

        # qvel 위치
        self.qvel_addr = np.array([
            self.model.jnt_dofadr[j]
            for j in self.joint_ids
        ])

        # --------------------------------
        # Actuator ID 찾기
        # --------------------------------

        self.actuator_ids = []

        for name in self.ACTUATOR_NAMES:

            actuator_id = mujoco.mj_name2id(
                self.model,
                mujoco.mjtObj.mjOBJ_ACTUATOR,
                name,
            )

            if actuator_id == -1:
                raise RuntimeError(
                    f"Actuator를 찾지 못함: {name}"
                )

            self.actuator_ids.append(
                actuator_id
            )

        self.actuator_ids = np.array(
            self.actuator_ids
        )

        # actuator 제한
        self.ctrl_low = (
            self.model.actuator_ctrlrange[
                self.actuator_ids,
                0
            ].copy()
        )

        self.ctrl_high = (
            self.model.actuator_ctrlrange[
                self.actuator_ids,
                1
            ].copy()
        )

        # --------------------------------
        # Cube
        # --------------------------------

        self.cube_body_id = mujoco.mj_name2id(
            self.model,
            mujoco.mjtObj.mjOBJ_BODY,
            "cube",
        )

        self.cube_joint_id = mujoco.mj_name2id(
            self.model,
            mujoco.mjtObj.mjOBJ_JOINT,
            "cube_joint",
        )

        if self.cube_body_id == -1:
            raise RuntimeError(
                "cube body를 찾지 못했습니다."
            )

        if self.cube_joint_id == -1:
            raise RuntimeError(
                "cube_joint를 찾지 못했습니다."
            )

        self.cube_qpos_addr = (
            self.model.jnt_qposadr[
                self.cube_joint_id
            ]
        )

        # --------------------------------
        # End-Effector
        # --------------------------------

        self.gripper_site_id = mujoco.mj_name2id(
            self.model,
            mujoco.mjtObj.mjOBJ_SITE,
            "gripperframe",
        )

        if self.gripper_site_id == -1:
            raise RuntimeError(
                "gripperframe site를 찾지 못했습니다."
            )

        # --------------------------------
        # Action
        # --------------------------------
        #
        # [-1, 1] 범위 값 6개
        #

        self.action_space = spaces.Box(
            low=-1.0,
            high=1.0,
            shape=(6,),
            dtype=np.float32,
        )

        # 한 RL step에서 각 관절 target을
        # 얼마나 변경할 것인지
        self.delta_scale = np.array(
            [
                0.035,
                0.035,
                0.040,
                0.040,
                0.050,
                0.080,
            ],
            dtype=np.float64,
        )

        # --------------------------------
        # Observation
        # --------------------------------
        #
        # joint position       6
        # joint velocity       6
        # gripper xyz          3
        # cube xyz             3
        # cube-gripper xyz     3
        #
        # 총 21
        #

        self.observation_space = spaces.Box(
            low=-np.inf,
            high=np.inf,
            shape=(21,),
            dtype=np.float32,
        )

        self.targets = np.zeros(
            6,
            dtype=np.float64,
        )

        self.prev_distance = 0.0

    # --------------------------------
    # 로봇 관절 위치
    # --------------------------------

    def get_joint_positions(self):

        return np.array([
            self.data.qpos[a]
            for a in self.qpos_addr
        ])

    # --------------------------------
    # 관절 속도
    # --------------------------------

    def get_joint_velocities(self):

        return np.array([
            self.data.qvel[a]
            for a in self.qvel_addr
        ])

    # --------------------------------
    # Cube 위치
    # --------------------------------

    def get_cube_position(self):

        return self.data.xpos[
            self.cube_body_id
        ].copy()

    # --------------------------------
    # Gripper 위치
    # --------------------------------

    def get_gripper_position(self):

        return self.data.site_xpos[
            self.gripper_site_id
        ].copy()

    # --------------------------------
    # Observation
    # --------------------------------

    def get_observation(self):

        qpos = self.get_joint_positions()

        qvel = self.get_joint_velocities()

        gripper_pos = (
            self.get_gripper_position()
        )

        cube_pos = (
            self.get_cube_position()
        )

        relative_pos = (
            cube_pos - gripper_pos
        )

        observation = np.concatenate([
            qpos,
            qvel,
            gripper_pos,
            cube_pos,
            relative_pos,
        ])

        return observation.astype(
            np.float32
        )

    # --------------------------------
    # Reset
    # --------------------------------

    def reset(
        self,
        seed=None,
        options=None,
    ):

        super().reset(seed=seed)

        mujoco.mj_resetData(
            self.model,
            self.data,
        )

        # 처음 자세
        start_q = np.array(
            [
                0.0,
                0.0,
                0.0,
                0.0,
                0.0,
                self.GRIPPER_OPEN,
            ],
            dtype=np.float64,
        )

        # 로봇 관절 초기 위치
        for value, addr in zip(
            start_q,
            self.qpos_addr,
        ):

            self.data.qpos[
                addr
            ] = value

        # --------------------------------
        # Cube 초기 위치
        # --------------------------------
        #
        # 수동 grasp에 성공했던 위치
        #

        qadr = self.cube_qpos_addr

        if self.randomize_cube:

            cube_x = float(
                self.np_random.uniform(
                    0.20,
                    0.24,
                )
            )

            cube_y = float(
                self.np_random.uniform(
                    -0.05,
                    0.05,
                )
            )

        else:

            cube_x = 0.22
            cube_y = 0.00


        self.data.qpos[
            qadr:qadr + 7
        ] = np.array([
            cube_x,
            cube_y,
            0.020,
            1.0,
            0.0,
            0.0,
            0.0,
        ])

        self.data.qvel[:] = 0.0

        # actuator target
        self.targets = start_q.copy()

        self.targets = np.clip(
            self.targets,
            self.ctrl_low,
            self.ctrl_high,
        )

        self.data.ctrl[
            self.actuator_ids
        ] = self.targets

        mujoco.mj_forward(
            self.model,
            self.data,
        )

        # cube가 바닥에 안정화될 시간
        for _ in range(50):

            mujoco.mj_step(
                self.model,
                self.data,
            )

        self.step_count = 0

        gripper_pos = (
            self.get_gripper_position()
        )

        cube_pos = (
            self.get_cube_position()
        )

        self.prev_distance = float(
            np.linalg.norm(
                cube_pos
                - gripper_pos
            )
        )

        observation = (
            self.get_observation()
        )

        info = {
            "distance":
                self.prev_distance
        }

        return observation, info

    # --------------------------------
    # Step
    # --------------------------------

    def step(self, action):

        self.step_count += 1

        action = np.asarray(
            action,
            dtype=np.float64,
        ).copy()

        action = np.clip(
            action,
            -1.0,
            1.0,
        )

        # 현재 Reach 학습에서는
        # gripper를 policy가 건드리지 못하게 함
        action[5] = 0.0

        # 현재 목표값에 delta 추가
        self.targets += (
            action
            * self.delta_scale
        )

        # actuator limit 적용
        self.targets = np.clip(
            self.targets,
            self.ctrl_low,
            self.ctrl_high,
        )

        # gripper는 항상 OPEN
        self.targets[5] = (
            self.GRIPPER_OPEN
        )

        self.data.ctrl[
            self.actuator_ids
        ] = self.targets

        # 물리 simulation 진행
        for _ in range(
            self.frame_skip
        ):

            mujoco.mj_step(
                self.model,
                self.data,
            )

        # --------------------------------
        # 거리 계산
        # --------------------------------

        gripper_pos = (
            self.get_gripper_position()
        )

        cube_pos = (
            self.get_cube_position()
        )

        distance = float(
            np.linalg.norm(
                cube_pos
                - gripper_pos
            )
        )

        # 이전보다 가까워진 정도
        progress = (
            self.prev_distance
            - distance
        )

        # --------------------------------
        # Reward
        # --------------------------------

        reward = (
            -5.0 * distance
            + 20.0 * progress
            - 0.001
            * np.sum(action ** 2)
        )

        # 블록과 3.5cm 이내면 성공
        success = (
            distance < 0.035
        )

        if success:

            reward += 20.0

        self.prev_distance = distance

        terminated = success

        truncated = (
            self.step_count
            >= self.max_steps
        )

        observation = (
            self.get_observation()
        )

        info = {
            "distance": distance,
            "success": success,
            "gripper_position":
                gripper_pos.copy(),
            "cube_position":
                cube_pos.copy(),
        }

        return (
            observation,
            float(reward),
            terminated,
            truncated,
            info,
        )
~~~~

### check_env.py

~~~~text
from stable_baselines3.common.env_checker import check_env

from so101_env import SO101ReachEnv


env = SO101ReachEnv()


print("=== Gymnasium 환경 검사 시작 ===")

check_env(
    env,
    warn=True,
)

print("=== 환경 검사 통과 ===")


obs, info = env.reset()

print()
print("Observation shape:")
print(obs.shape)

print()
print("초기 distance:")
print(info["distance"])


print()
print("Random action 테스트 시작")


for step in range(1000):

    action = (
        env.action_space.sample()
    )

    (
        obs,
        reward,
        terminated,
        truncated,
        info,
    ) = env.step(action)

    if step % 100 == 0:

        print(
            "step =",
            step,
            "| distance =",
            round(
                info["distance"],
                4
            ),
            "| reward =",
            round(
                reward,
                4
            ),
        )

    if terminated or truncated:

        obs, info = env.reset()


print()
print("=== Random action 테스트 완료 ===")
~~~~

### 원문 블록 25

~~~~text
cd C:\PBR\rl
python check_env.py
~~~~

### 원문 블록 26

~~~~text
=== Gymnasium 환경 검사 시작 ===
=== 환경 검사 통과 ===

Observation shape:
(21,)

초기 distance:
...

Random action 테스트 시작
...
=== Random action 테스트 완료 ===
~~~~

### train_reach.py

~~~~text
from pathlib import Path
import argparse

from stable_baselines3 import SAC
from stable_baselines3.common.monitor import Monitor

from so101_env import SO101ReachEnv


# =============================
# 명령행 옵션
# =============================

parser = argparse.ArgumentParser()

parser.add_argument(
    "--steps",
    type=int,
    default=20_000,   # 기본값을 2만 step으로 변경
)

args = parser.parse_args()


# =============================
# 저장 폴더
# =============================

ROOT = Path(__file__).parent

MODEL_DIR = ROOT / "models"

MODEL_DIR.mkdir(
    exist_ok=True
)


# =============================
# 환경
# =============================

env = SO101ReachEnv(
    randomize_cube=True
)

env = Monitor(env)


# =============================
# SAC
# =============================

model = SAC(
    policy="MlpPolicy",
    env=env,

    learning_rate=3e-4,

    buffer_size=200_000,

    learning_starts=5_000,

    batch_size=256,

    gamma=0.99,

    train_freq=1,

    gradient_steps=1,

    verbose=1,

    device="auto",
)


# =============================
# 저장 경로
# =============================

save_path = (
    MODEL_DIR
    / "reach_random_sac"
)


print()
print("=============================")
print("SO-101 Random Reach 학습 시작")
print("Timesteps:", args.steps)
print("=============================")
print()


# =============================
# 학습
# =============================

try:

    model.learn(
        total_timesteps=args.steps
    )

    print()
    print("정상적으로 학습 완료")


except KeyboardInterrupt:

    print()
    print("=============================")
    print("Ctrl+C 입력")
    print("학습을 중간 종료합니다.")
    print("현재까지 학습한 모델을 저장합니다.")
    print("=============================")


finally:

    model.save(
        str(save_path)
    )

    env.close()

    print()
    print("=============================")
    print("모델 저장 완료")
    print(
        "저장:",
        str(save_path) + ".zip"
    )
    print("=============================")
~~~~

### 원문 블록 28

~~~~text
cd C:\PBR\rl
python train_reach.py --steps 20000
~~~~

### 원문 블록 29

~~~~text
---------------------------------
| rollout/           |          |
|    ep_len_mean     | 225      |
|    ep_rew_mean     | -219     |
| time/              |          |
|    episodes        | 44       |
|    fps             | 54       |
|    time_elapsed    | 182      |
|    total_timesteps | 9903     |
| train/             |          |
|    actor_loss      | -26.6    |
|    critic_loss     | 0.29     |
|    ent_coef        | 0.237    |
|    ent_coef_loss   | -12.4    |
|    learning_rate   | 0.0003   |
|    n_updates       | 4902     |
---------------------------------
~~~~

### eval_reach.py

~~~~text
from pathlib import Path
import time

import numpy as np
import mujoco.viewer

from stable_baselines3 import SAC

from so101_env import SO101ReachEnv


ROOT = Path(__file__).parent

MODEL_PATH = (
    ROOT
    / "models"
    / "reach_random_sac"
)


# 블록 위치를 랜덤하게 생성
env = SO101ReachEnv(
    randomize_cube=True
)


# 기존 고정 위치에서 학습했던 모델
model = SAC.load(
    str(MODEL_PATH)
)


NUM_EPISODES = 10


with mujoco.viewer.launch_passive(
    env.model,
    env.data,
    show_left_ui=True,
    show_right_ui=True,
) as viewer:

    viewer.cam.lookat[:] = [
        0.10,
        0.0,
        0.10,
    ]

    viewer.cam.distance = 0.65
    viewer.cam.azimuth = 140
    viewer.cam.elevation = -25


    for episode in range(
        1,
        NUM_EPISODES + 1
    ):

        if not viewer.is_running():
            break

        # 새로운 에피소드
        # 여기서 cube 위치도 새로 랜덤 생성됨
        obs, info = env.reset()

        print()
        print(
            "=============================="
        )

        print(
            "Episode:",
            episode
        )

        print(
            "초기 distance:",
            round(
                info["distance"],
                4
            )
        )

        step_count = 0


        while viewer.is_running():

            action, _ = model.predict(
                obs,
                deterministic=True,
            )

            (
                obs,
                reward,
                terminated,
                truncated,
                info,
            ) = env.step(action)

            step_count += 1

            viewer.sync()

            time.sleep(
                env.model.opt.timestep
                * env.frame_skip
            )


            if terminated or truncated:

                print(
                    "success:",
                    info["success"]
                )

                print(
                    "최종 distance:",
                    round(
                        info["distance"],
                        4
                    )
                )

                print(
                    "cube 위치:",
                    np.round(
                        info["cube_position"],
                        3
                    )
                )

                print(
                    "걸린 step:",
                    step_count
                )

                break


print()
print("==============================")
print("10 Episode 평가 완료")
~~~~

### 원문 블록 31

~~~~text
python eval_reach.py
~~~~

### 원문 블록 32

~~~~text
관절 위치       6
관절 속도       6
그리퍼 위치 xyz 3
블록 위치 xyz   3
블록-그리퍼 상대위치 xyz 3
-------------------------
총 21차원
~~~~

### 원문 블록 33

~~~~text
a0 = shoulder_pan
a1 = shoulder_lift
a2 = elbow_flex
a3 = wrist_flex
a4 = wrist_roll
a5 = gripper
~~~~

## 파지 및 위치 랜덤화 개발 이력

### 원문 블록 34

~~~~text
1. 초기 강화학습 및 그리퍼 제어 개선 (V1~V9)
V1: 기본 LIFT 보상 설계. 그리퍼가 거의 닫히지 않는 문제 발생.
V2: 그리퍼 닫힘 보상 강화. 시작부터 그리퍼를 닫는 문제 발생.
V3: 물체 접촉 후 닫도록 보상 수정. 여전히 OPEN 동작을 선호.
V4: 물체와 거리 4cm 이내에서 닫기 보상 적용. 그리퍼 닫힘 불안정.
V5: 그리퍼를 Absolute Control로 변경. OPEN/CLOSE 반복 진동 발생.
V6: 그리퍼 제어와 보상 구조 안정화 시도. 안정적인 파지 실패.
V7: 그리퍼를 느린 Delta Control(action[5] × 0.03)로 변경. 물체 접근은 개선됐지만 닫기가 불안정.
V8: 거리 4.5cm 밖에서는 OPEN, 안에서는 CLOSE만 허용하는 방식 제안. 실제 적용하지 않음.
V9: QT-Opt 논문을 참고해 그리퍼를 안정적인 OPEN/CLOSE 방식으로 변경. 접근 진행량·LIFT 진행량·최종 성공 중심의 단순 보상 구조로 재설계.
V9 이후 물리환경 개선

기존 단일 Convex Hull 충돌 모델의 그리퍼 파지 문제 확인.
CoACD 기반 복합 충돌 모델로 변경하여 실제 손가락 접촉 형태 개선.
MuJoCo noslip_iterations=3 적용으로 물체 미끄러짐 감소.
성공 가능한 Pregrasp 자세와 Teacher LIFT/HOLD 궤적 확보.
검증된 물리환경에서 물체를 약 8.5cm 들어 올리고 3초 유지하는 동작 재현.

2. 모방학습 및 신경망 안정화 (V10~V19)
V10: 성공 궤적을 이용한 SAC Actor 기반 행동 모방학습(BC) 도입. Offline 오차는 작았지만 실제 연속 제어에서 관절 명령 폭주.
V11: 접촉 유지 이력(Contact Streak)을 관측에 추가하고 입력 정규화 Clipping 적용. 초기 안정성은 개선됐지만 연속 제어 실패.
V12: Grasp-ready 조건을 이용한 Causal Retiming 적용. 불필요한 CLOSE 대기 시간을 제거했지만 관절 명령 누적 오차 지속.
V13: Arm 제어를 Delta Target에서 Absolute Target 방식으로 변경. 목표 관절각 표현 오차는 감소했으나 실제 제어에서는 폭주.
V14: 실제 MuJoCo 물리 시뮬레이션으로 CLOSE 주변 Recovery 학습 데이터 추가. Offline 오차는 크게 감소했지만 연속 제어 실패.
V15: 관절 속도(qvel) 정규화를 데이터 표준편차 대신 물리 기반 Fixed Scale로 변경. 초기 관측 분포 이탈 감소, 제어 폭주는 지속.
V16: 관절 상태를 Nominal 자세 대비 상대각과 Target Tracking Error로 변경. 관측 중복성은 줄었지만 정책 안정화 실패.
V17: 검증된 Trajectory Teacher 기반 Safe-DAgger 적용. 3회 학습으로 포화 시점이 늦어졌으나 자율 LIFT 실패.
V18: Feed-forward Actor를 LSTM Recurrent Actor로 변경. 초기 폭주를 억제하고 자율 GRASP에 성공했으나 LIFT 상승량 부족.
V19: LIFT 구간 Sequence Oversampling 적용. Elbow 진행량이 일부 증가했지만 5cm LIFT 실패.

3. LIFT 전용 강화학습 개발 (V20~V26)
V20: Teacher 성공 궤적 기반 Reverse Curriculum SAC 도입. 과도한 상승 보상 때문에 물체를 빠르게 투척하는 행동 학습.
V21: 5cm 이후 상승 보상을 제한하는 Capped Potential Reward 적용. 보상 구조는 개선됐지만 과격한 관절 명령과 투척 문제 지속.
V22: Teacher의 실제 관절 이동량을 기준으로 Bounded-Delta Action 적용. 투척 문제를 크게 줄이고 Curriculum Level 1~3 성공. Level 4의 3초 유지 불안정.
V23: Level 4 초기 높이별 Curriculum 학습 적용. 5cm 상승 및 1초 유지 10/10 성공, 3초 유지 5/10 성공.
V24: HOLD 구간 Wrist 관절 보호 Guard를 적용한 SAC Fine-Tuning. 3초 유지 성공률을 Balanced 9/10, Paired 18/19까지 개선.
V25: LIFT Elbow 명령 회귀를 개선하기 위한 Teacher-Action Regularization 제안. 핵심 상태가 Teacher OOD로 판정되어 학습 없이 중단.
V26: Level 4 초기 상태와 Near-HOLD 상태를 혼합한 SAC Fine-Tuning 적용. 기존 성공 동작이 일부 퇴화하여 개선 실패. V24 모델 유지.

4. 추가 제어 검증 및 최종 성공
V26 이후에는 모델을 추가 학습하지 않고 기존 V18과 V24를 활용한 제어 조합을 검증했다.
P0/P15 전체 정책 전환 실험: 기존 성공 동작이 퇴화하여 미채택.
Elbow 관절만 선택적으로 보완하는 제어 실험: LIFT 속도는 개선됐지만 HOLD 안정성 부족으로 미채택.
최종적으로 V18 GRASP + V24 SAC LIFT/HOLD를 연결한 단일 자율 제어 시스템 채택.
~~~~

### 원문 블록 35

~~~~text
5. 박스 위치 랜덤화 및 자율 접근 개발 (V27-A~V27-G)
- V27-A — 기존 V18+V24를 고정하고 박스 X/Y 위치를 ±5mm 범위에서 변경했다. 45개 중 유효 초기 상태는 28개였으며, 엄격한 3초 HOLD는 27/28 성공했다. 나머지 17개는 초기 관통으로 평가에서 제외했다.
- V27-B — HOME에서 랜덤 박스 위치의 Pregrasp까지 이동하는 Jacobian 기반 IK와 경로 계획을 구현했다. 접근 25/45, 전체 미션 24/45 성공했다.
- V27-C — Pregrasp 방향 허용 오차를 약 0.231°에서 0.5°·1.0°로 비교했다. 기존 성공 24개를 유지하고 7개를 추가해 전체 미션 31/45를 기록했다.
- V27-D — 손가락–박스 상대 파지 기하를 보존하는 IK를 개발했다. 위치 오차는 줄었지만 큰 방향 오차가 발생해 전체 미션 2/45에 그쳤다. 미채택했다.
- V27-E — Jacobian과 SVD로 방향 실패를 분석했다. 파지 위치를 고정하면 국소적으로 제어할 수 있는 독립 회전 조합은 2개였으며, V27-D 목적함수에서 빠진 회전 성분이 주요 문제였다.
- V27-F — 도달 가능한 회전 공간과 전체 SO(3) 오차를 반영한 IK 보정을 적용했다. 기존 성공 31개를 유지하고 2개를 추가해 개발 위치 33/45에 성공했다.
- V27-G — 새로운 랜덤 위치 48개에서 V27-C와 V27-F를 비교했다. 두 방식 모두 3초 HOLD 31/48, 접근 안전 조건 포함 28/48이었다. 추가 개선이 없어 V27-F는 미채택했다.
HOME에서 랜덤 박스에 접근한 뒤 V18 GRASP와 V24 LIFT/HOLD를 연결하는 시스템을 구현했다. 접근은 IK·경로 계획 방식이며, 별도 랜덤 위치의 안전 미션 성공률은 28/48, 약 58.3%였다.
6. 접근 경로 안전성 및 관절 제어 개선 (V27-H~V27-O)
- V27-H — 접근 중 Clearance 감소 원인을 분석했다. 계획에서 검사한 경로와 실제 Rate-limited Target 경로가 달랐고, wrist_flex 추종 Overshoot도 확인했다.
- V27-I — Collision Checking 대상을 실제 Actuator Target 궤적으로 변경했다. 계획·실행 Target 불일치는 0건이었으며, 개발 위치 안전 미션은 30/45 성공했다.
- V27-J — Geom Pair별 고정 Safety Margin을 검증했다. 위험 경로 1개를 탐지했지만 안전 경로 34개도 모두 차단해 미채택했다.
- V27-K — 접근 단계·목표 속도·Clearance 구간을 반영한 조건부 Margin을 검증했다. 데이터 부족과 과도한 차단 문제로 미채택했다.
- V27-L — 최종 접근의 wrist_flex 목표각 변화 속도를 50%로 낮췄다. 추종 오차는 약 36.5% 감소했지만 Clearance 기준을 충족하지 못했다.
- V27-M — 최종 접근 손목에 Minimum-Jerk 궤적을 적용했다. 위험 위치의 Clearance가 0.099927mm로 기존 0.1mm 기준에 미달했다.
- V27-N — 손목 오차가 줄어든 뒤에도 남는 Clearance 감소를 분석했다. Shoulder와 Elbow의 잔여 추종 오차가 함께 영향을 주는 것을 확인했다.
- V27-O — 기존 IK에 결정론적 Multi-start 초기값 탐색을 추가했다. 169개 초기값을 시험했지만 추가 성공은 없었고, 안전 미션 30/45를 유지했다.
이후 접근 제어의 기준은 V27-C IK와 V27-I 경로 안전 검사로 유지했다.
7. 랜덤 위치 접근 강화학습 초기 실험 (V28-A)
- 새로운 APPROACH 전용 정책을 만들고, V27-I를 Teacher로 사용했다.
- TRAIN 위치 316개에서 안전 접근 성공 궤적 200개를 수집했다. 데이터는 총 85,212 Transitions였다.
- 41D Observation과 5D Bounded-Delta Action을 사용하는 Feed-forward BC 정책을 20 Epoch 학습했다.
- BC MSE는 약 0.000986이었지만 실제 Closed-loop 접근은 0/24였다.
- BC를 초기값으로 SAC를 학습했다. 약 81,000 Step까지 진행됐지만 복구 가능한 마지막 Checkpoint는 75k였고, 목표 100k는 완료하지 못했다.
- TRAIN에서 BC와 SAC 모두 안전 접근 0/24였다. 별도 TEST에서도 V28 안전 미션은 0/24였으며, 기존 V27-I는 15/24였다.
V28-A는 미채택했다. Offline 행동 예측 오차가 작아도 실제 연속 제어에서는 오차가 누적되는 문제가 있었다.
8. 접근 BC 실패 분석 및 개선 실험 (V28-B~V28-J)
- V28-B — Teacher Action 재생 3/3이 정확히 일치했다. Observation과 Action Mapping은 정상이며, BC의 작은 오차가 Closed-loop에서 증폭되는 것을 확인했다.
- V28-C — BC가 이탈한 상태에서 Teacher의 안전 복구 시연을 수집했다. 30개 복구와 12,174 Transitions를 추가했지만 안전 접근은 0/24였다. 최초 이탈 중앙값은 22→113.5 Step으로 늦어졌다.
- V28-D — 실패 직전 안전 상태 72개를 저장하고 복원을 검증했다. Teacher는 52/72 상태를 복구했다. BC에서는 Wrist Target 누적, 실제 관절 초과, Clearance 실패가 확인됐다.
- V28-E — 새로운 TRAIN 위치에서 후반 안전 복구 데이터를 추가했다. 최초 이탈 중앙값은 191 Step까지 늦어졌고 Wrist Target 초과는 2건으로 줄었다. 안전 접근은 여전히 0/24였고 Timeout은 15건이었다.
- V28-F — 41D Observation과 Teacher Phase·Waypoint 정보를 분석했다. Phase 정보와 행동 일관성 사이의 연관성은 있었지만, Phase 누락을 실패의 직접 원인으로 확정하지 못했다.
- V28-G — RL Step과 2ms Physics Step 로그를 추가했다. Timeout 15개 중 13개에서 실제 관절 추종보다 잘못된 Target 수렴이 주요 문제로 나타났다.
- V28-H — BC에 최종 목표 Target 수렴 보조 손실을 추가했다. 안전 접근은 0/24였고 Clearance 실패와 Target 초과도 개선되지 않아 미채택했다.
- V28-I — Bounded-Delta Action을 Bounded Absolute-Target Action으로 변경했다. Teacher 재생은 정확했지만 학습 정책은 안전 접근 0/24, 관절 위반 9건, Clearance 실패 15건이었다.
- V28-J — 절대 목표각 예측 오차와 Slew Limit의 관계를 분석했다. 잘못된 이동 방향과 초기 오차 증폭이 확인됐으며, 높은 Slew 적용률만으로 실패 원인을 설명할 수는 없었다.
복구 데이터, 보조 손실, Absolute Action 변경 모두 실제 안전 접근 성공으로 이어지지 않았다. 학습 기반 독립 접근 정책은 미채택 상태다.
9. Reference 기반 Residual SAC 실험 (V28-K~V28-O)
- V28-K — V27-I Reference Target 주변의 작은 보정만 출력하는 Residual SAC를 구현했다. Zero-Residual은 접근 18/24, 전체 미션 17/24를 재현했다. 학습 워커의 계획기 연결 문제가 발견돼 학습 모델은 미채택했다.
- V28-L — 실제 Windows 자식 워커에서 Reference 연결과 Zero-Residual을 검증한 뒤 50,000 Step을 새로 학습했다. 0-Step은 기존 성능을 재현했지만 25k와 50k는 접근·전체 미션 모두 0/24였다.
- V28-M — ARRIVAL_SETTLE에서 Residual을 차단했다. 정착 중 Target Drift는 제거됐지만 진입 이전부터 정렬에 실패해 접근은 0/24였다.
- V28-N — 정착 Gate에 Waypoint 3 Residual 차단을 추가했다. 해당 구간의 Target 이탈은 줄었지만 다른 구간의 오차가 남아 접근은 0/24였다.
- V28-O — 기존 접근의 정렬 실패 위치 3개에 최대 50 Step의 국소 Jacobian 보정을 시험했다. train_001, train_013, train_019 모두 안전 접근과 전체 미션에 성공했다.
Residual SAC는 미채택했다. V28-O에서는 IK 기반 국소 정렬 보정의 물리적 가능성을 확인했다.
10. 접근 성공률 및 관절 안전성 개선 (V29-A~V29-E)
- V29-A — 국소 정렬 보정을 적용해 TRAIN 접근 18→21/24, 전체 미션 17→20/24로 개선했다. 새 랜덤 60개에서는 접근 33→46/60, 엄격한 HOLD 32→44/60이었다. 전체 에피소드 관절 위반이 남아 최종 채택은 보류했다.
- V29-B — Reference 생성에 실패한 14개 위치에서 작은 대체 목표 자세를 탐색했다. 기존 Reference 46개를 보존하면서 13개를 추가했다. 안전 접근 59/60, 엄격한 HOLD 57/60, 전체 관절 무위반 HOLD는 2/60이었다.
- V29-C — 관절 위반 55개를 분석했다. 최초 위반은 LIFT 초반 Wrist 상한 42개, HOLD 중 Elbow 하한 13개였다.
- V29-D — 기존 Wrist Guard를 V24 첫 제어 Step부터 활성화했다. HOLD 57/60을 유지하면서 Wrist 위반은 1개로 줄었다. Elbow 위반은 53개였고, 전체 관절 무위반 HOLD는 4/60이었다.
- V29-E — HOLD 구간에 Elbow 하한 속도 인식 보호를 추가했다. 엄격한 HOLD 57/60, 전체 관절 무위반 HOLD 56/60을 기록했다. 관절 위반은 1개가 남았다.
접근과 관절 안전성은 개선됐지만 접촉·관통 문제를 추가로 확인해야 했다.
11. 파지 접촉 및 전환 상태 분석 (V29-F~V29-J)
- V29-F — Geom 28–335가 고정 손가락과 박스임을 확인했다. 60개 중 50개에서 CLOSE 이전 접촉과 실제 힘 전달이 발생했다.
- V29-G — V18 OPEN 구간에 Shadow 기반 Pre-CLOSE Gate를 추가했다. CLOSE 이전 간섭은 50→0/60으로 줄었다. 엄격한 HOLD와 관절 무위반 HOLD는 모두 56/60이었다. 기존 성공 3개가 실패하고 기존 실패 2개가 성공해 최종 채택은 보류했다.
- V29-H — 결과가 바뀐 5개 위치의 CLOSE 상태, 접촉력, V18→V24 전환 상태를 분석했다. Gate로 달라진 파지 상태가 후속 LIFT/HOLD에 영향을 주는 것을 확인했다.
- V29-I — 파지 이후 손–박스 상대 자세 보정을 탐색했다. 안전 조건을 만족하는 후보를 확보하지 못해 60개 평가는 진행하지 않았다.
- V29-J — V18 시작 전 Pregrasp 미세 보정을 시험했다. new_028의 HOLD를 복구하고 new_058의 성공을 유지했지만, 박스–바닥과 손가락–박스 겹침이 증가해 확대 평가를 중단했다.
V29-G는 CLOSE 이전 간섭을 제거한 개발 후보로 유지했다. CLOSE 이후 깊은 겹침은 미해결 상태였다.
12. 충돌 형상 및 접촉 물리 진단 (V29-K~V29-N)
- V29-K — 두 위치의 A/B 궤적에서 2ms 접촉력과 박스 운동을 분석했다. 손가락 하중, 박스 회전, 바닥 겹침이 함께 발생하는 것을 확인했다.
- V29-L — 원본 STL과 CoACD 충돌 형상을 같은 자세에서 비교했다. 원본 손가락도 박스와 약 6.131~6.944mm 교차했다. CoACD의 추가 차이는 약 0.3mm여서 충돌 형상 근사만으로 전체 겹침을 설명할 수 없었다.
- V29-M — 실제 접촉 파라미터와 Solver 상태를 분석했다. 손가락–박스와 박스–바닥의 solref는 [0.02, 1]이었다. 깊은 겹침이 지속됐지만 Solver 반복 상한 도달은 관측되지 않았다.
- V29-N — 손가락–박스 접촉에만 solref [0.01, 1]을 적용했다. 두 위치의 최대 손가락 겹침은 약 7.265→2.547mm, 6.458→2.606mm로 줄었고 모두 HOLD에 성공했다. 접촉력 피크와 일부 바닥 겹침이 증가해 미채택했다.
손가락 접촉을 단단하게 만들면 겹침은 줄었지만 하중과 박스 기울어짐이 달라졌다. 미션 성공과 접촉 물리의 타당성을 함께 확인해야 하는 상태다.
13. 추가 접촉 개선 실험
- 그리퍼 닫힘 토크 한도를 25%와 50% 낮춘 두 모델을 시험했다. 두 위치 모두 엄격한 HOLD에 성공했지만, 접촉력과 바닥 겹침 기준을 동시에 만족하지 못했다.
- 토크 한도 25% 감소와 접촉 시간상수 13ms를 함께 적용했다. HOLD는 유지됐지만 바닥 겹침이 약 4mm로 증가해 미채택했다.
- 접촉 직전 구간에서 닫힘 속도를 50%·25%로 낮췄다. 두 위치 모두 HOLD에 성공했지만 일부 바닥 겹침이 증가해 미채택했다.
- new_028의 바닥 겹침 피크를 분석한 결과, 박스 중심이 높아져도 기울기가 커지면 모서리가 바닥에 더 깊게 겹칠 수 있음을 확인했다.
추가 실험은 기존 두 개발 위치에서 수행했다. 새로운 위치 일반화 성능은 아직 검증하지 않았다.
14. 현재 프로젝트 상태 및 다음 작업
현재 시스템 구성은 다음과 같다.
- APPROACH — V27-I IK·경로 계획
- Reference 실패 복구 — V29-B 대체 목표 탐색
- 최종 정렬 — V28-O 국소 Jacobian 보정
- GRASP — V18 LSTM과 V29-G Pre-CLOSE Gate
- LIFT/HOLD — V24 SAC, 조기 Wrist Guard, HOLD Elbow Guard
평가 항목	결과
고정 Pregrasp GRASP/LIFT/HOLD	지정 평가 8/8 성공
초기 별도 랜덤 48개 안전 미션	28/48 성공
개발 위치 60개 접근	59/60 성공
V29-E 엄격한 HOLD	57/60 성공
V29-E 전체 관절 무위반 HOLD	56/60 성공
V29-G 엄격한 HOLD	56/60 성공
V29-G 전체 관절 무위반 HOLD	56/60 성공
V29-G CLOSE 이전 비의도 접촉	0/60
학습 기반 APPROACH	검증한 BC·SAC 후보 모두 미채택
CLOSE 이후 깊은 형상 겹침	미해결
~~~~
