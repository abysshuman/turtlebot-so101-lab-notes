const commands = (...lines) => lines.join('\n');

export const collections = {
  'presentation-files': {
    title: '발표자료 PDF와 원본',
    files: [
      ['Physical AI 제어와 선형대수', '/turtlebot-so101-lab-notes/files/presentations/physical-ai-linear-algebra.pdf', 'PDF'],
      ['Sim2Real 발표자료', '/turtlebot-so101-lab-notes/files/presentations/sim2real.pdf', 'PDF'],
      ['PoseCNN · 6D 물체 자세 추정', '/turtlebot-so101-lab-notes/files/presentations/posecnn.pdf', 'PDF'],
      ['로봇팔 순운동학과 역운동학', '/turtlebot-so101-lab-notes/files/presentations/robot-kinematics.pptx', 'PPTX'],
      ['역운동학과 PID 제어', '/turtlebot-so101-lab-notes/files/presentations/inverse-kinematics-pid.pptx', 'PPTX'],
      ['YOLO 객체 탐지 실습', '/turtlebot-so101-lab-notes/files/presentations/yolo-practice.pptx', 'PPTX'],
      ['Vision–Language–Action 발표자료', '/turtlebot-so101-lab-notes/files/presentations/vla.pptx', 'PPTX'],
      ['MuJoCo 설치와 기초 사용법', '/turtlebot-so101-lab-notes/files/presentations/mujoco-basics.pptx', 'PPTX'],
      ['Sim2Real 조사 노트', '/turtlebot-so101-lab-notes/files/presentations/sim2real-notes.hwpx', 'HWPX'],
      ['Physical AI 발표 웹페이지 소스', '/turtlebot-so101-lab-notes/files/code/physical-ai-presentation.html.txt', 'HTML 소스'],
    ],
  },
  'mujoco-files': {
    title: 'MuJoCo 데모와 연습 코드',
    files: [
      ['SO-101 파지·들어 올리기 데모', '/turtlebot-so101-lab-notes/files/code/so101-demo.zip', 'ZIP'],
      ['SO-101 데모 README', '/turtlebot-so101-lab-notes/files/code/so101-demo-readme.md', 'MD'],
      ['관절 검사·그리퍼·SAC 연습 스크립트 10개', '/turtlebot-so101-lab-notes/files/code/so101-mujoco-practice.zip', 'ZIP'],
    ],
  },
};

export const figures = {
  chassis: {
    url: '/turtlebot-so101-lab-notes/turtlebot-prototype.webp',
    alt: '카메라와 거리 센서가 달린 다층 TurtleBot3 차체',
    caption: '첨부한 TurtleBot3 차체 사진. 전방 센서와 다층 장착 공간을 볼 수 있다.',
  },
  gazebo: {
    url: '/turtlebot-so101-lab-notes/files/images/turtlebot-gazebo.webp',
    alt: 'Gazebo에서 TurtleBot3 주변으로 표시된 LiDAR 스캔',
    caption: 'Gazebo의 TurtleBot3 모델과 시뮬레이션 LiDAR 스캔.',
  },
  slam: {
    url: '/turtlebot-so101-lab-notes/files/images/turtlebot-slam.webp',
    alt: '왼쪽 RViz에서 작성 중인 지도와 오른쪽 Gazebo 장애물 월드',
    caption: 'Cartographer 지도 작성 실습. 왼쪽은 RViz, 오른쪽은 Gazebo 월드다.',
  },
  nav2: {
    url: '/turtlebot-so101-lab-notes/files/images/turtlebot-nav2.webp',
    alt: 'RViz에 표시된 지도와 Navigation2 비용 지도',
    caption: 'Nav2 실습에서 RViz로 확인한 지도와 비용 지도.',
  },
  turtlesim: {
    url: '/turtlebot-so101-lab-notes/files/images/ros2-turtlesim.webp',
    alt: 'TurtleSim에서 거북이가 움직이며 남긴 이동 경로',
    caption: 'ROS 2 발표 자료의 TurtleSim 조종 예시.',
  },
  grasp: {
    url: '/turtlebot-so101-lab-notes/files/images/mujoco-grasp.webp',
    alt: 'MuJoCo에서 노란 SO-101 로봇팔이 붉은 블록을 향해 그리퍼를 닫는 장면',
    caption: 'SO-101 데모 영상의 파지 단계.',
  },
  lift: {
    url: '/turtlebot-so101-lab-notes/files/images/mujoco-lift.webp',
    alt: 'MuJoCo에서 SO-101 로봇팔이 붉은 블록을 들어 올리는 장면',
    caption: '같은 시뮬레이션 데모의 상승·유지 단계.',
  },
};

export const demonstrations = {
  mujoco: {
    id: 'mujoco-video',
    title: 'MuJoCo 시연 영상',
    url: '/turtlebot-so101-lab-notes/files/videos/mujoco-so101-demonstration.mp4',
    poster: figures.grasp.url,
    caption: 'SO-101이 고정된 준비 자세에서 붉은 블록을 파지하고 들어 올려 유지하는 시뮬레이션 기록.',
    after: 'fixed-pregrasp',
  },
};

export const topicMaterials = {
  exploration: { figures: { mission: ['chassis'] }, files: [] },
  'prior-research': { figures: { 'training-tools': ['turtlesim'] }, files: ['presentation-files'] },
  mujoco: { figures: { 'fixed-pregrasp': ['grasp', 'lift'] }, files: ['mujoco-files'] },
  'turtlebot-navigation': {
    figures: { 'ros-environment': ['gazebo'], 'slam-nav2': ['slam', 'nav2'] },
    files: [],
  },
  'arm-build': { files: [] },
  'turtlebot-modification': { figures: { chassis: ['chassis'] }, files: [] },
};

const rosSetup = commands(
  'source /opt/ros/humble/setup.bash',
  'source ~/turtlebot3_ws/install/setup.bash',
  'export TURTLEBOT3_MODEL=burger',
  'export ROS_DOMAIN_ID=30',
);

export const guides = {
  'turtlebot-navigation': [
    {
      title: 'Windows에 프로젝트와 같은 Ubuntu 설치',
      shell: 'Windows PowerShell',
      text: 'WSL을 처음 설정한다면 관리자 PowerShell에서 실행한다. 재시작 요청이 나오면 재시작하고 Ubuntu에서 새 사용자 설정을 마친다. 이미 Ubuntu 22.04를 사용 중이라면 설치 줄을 건너뛴다.',
      code: commands('wsl --list --online', 'wsl --install -d Ubuntu-22.04', 'wsl -d Ubuntu-22.04'),
    },
    {
      title: 'ROS 2 Humble 저장소 등록과 설치',
      shell: 'WSL Ubuntu 22.04',
      text: 'ROS 2 Humble이 없는 Ubuntu 22.04용이다. Universe 저장소를 활성화하고 ROS 2의 Jammy용 APT 설정 패키지를 받은 뒤 데스크톱 도구를 설치한다. 마지막 명령에서 humble이 나오면 다음 단계로 넘어간다.',
      code: commands(
        'sudo apt update',
        'sudo apt install -y software-properties-common curl',
        'sudo add-apt-repository -y universe',
        'ROS_APT_SOURCE_VERSION="$(curl -fsSL -o /dev/null -w "%{url_effective}" https://github.com/ros-infrastructure/ros-apt-source/releases/latest | awk -F/ \'{print $NF}\')"',
        'test -n "$ROS_APT_SOURCE_VERSION" && curl -fL -o /tmp/ros2-apt-source.deb "https://github.com/ros-infrastructure/ros-apt-source/releases/download/$ROS_APT_SOURCE_VERSION/ros2-apt-source_$ROS_APT_SOURCE_VERSION.jammy_all.deb"',
        'sudo dpkg -i /tmp/ros2-apt-source.deb',
        'sudo apt update',
        'sudo apt install -y ros-humble-desktop',
        'source /opt/ros/humble/setup.bash',
        'echo "$ROS_DISTRO"',
      ),
    },
    {
      title: 'Gazebo·Cartographer·Nav2와 TurtleBot3 소스 다운로드',
      shell: 'WSL Ubuntu 22.04',
      text: '연구에 사용한 Humble 환경을 재현한다. Git으로 받을 저장소 네 개는 모터 SDK, 메시지 정의, 로봇 본체 패키지, Gazebo 시뮬레이션이다. rosdep이 처음 초기화되는 PC라면 sudo rosdep init과 rosdep update를 각각 한 번 실행한다.',
      code: commands(
        'sudo apt update',
        "sudo apt install -y git python3-colcon-common-extensions python3-rosdep 'ros-humble-gazebo-*'",
        'sudo apt install -y ros-humble-cartographer ros-humble-cartographer-ros',
        'sudo apt install -y ros-humble-navigation2 ros-humble-nav2-bringup',
        'source /opt/ros/humble/setup.bash',
        'mkdir -p ~/turtlebot3_ws/src',
        'cd ~/turtlebot3_ws/src',
        'git clone -b humble https://github.com/ROBOTIS-GIT/DynamixelSDK.git',
        'git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3_msgs.git',
        'git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3.git',
        'git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3_simulations.git',
        'cd ~/turtlebot3_ws',
        'rosdep install --from-paths src --ignore-src -r -y',
        'colcon build --symlink-install',
        'source install/setup.bash',
      ),
    },
    {
      title: 'TurtleSim으로 ROS 2 통신 확인',
      shell: 'WSL Ubuntu · 터미널 A/B',
      text: 'TurtleBot3를 띄우기 전에 ROS 2 발표에서 사용한 TurtleSim으로 노드 간 통신을 확인할 수 있다. 두 터미널에서 같은 도메인 ID를 사용하고, 키보드 터미널에 포커스를 둔 채 방향키를 누른다.',
      code: commands(
        '# 터미널 A',
        'sudo apt install -y ros-humble-turtlesim',
        'source /opt/ros/humble/setup.bash',
        'export ROS_DOMAIN_ID=30',
        'ros2 run turtlesim turtlesim_node',
        '',
        '# 터미널 B',
        'source /opt/ros/humble/setup.bash',
        'export ROS_DOMAIN_ID=30',
        'ros2 run turtlesim turtle_teleop_key',
      ),
    },
    {
      title: '가상 로봇 실행과 키보드 조종',
      shell: 'WSL Ubuntu · 터미널 A/B',
      text: '새 터미널마다 ROS 환경을 불러온다. A에서 Gazebo를 실행해 켜 둔 다음, B에서 키보드 조종을 실행한다.',
      code: commands(
        '# 터미널 A',
        rosSetup,
        'ros2 launch turtlebot3_gazebo empty_world.launch.py',
        '',
        '# 터미널 B',
        rosSetup,
        'ros2 run turtlebot3_teleop teleop_keyboard',
      ),
    },
    {
      title: '지도 작성·저장과 Nav2 실행',
      shell: 'WSL Ubuntu · 별도 터미널',
      text: '빈 월드 대신 장애물이 있는 월드를 실행한다. Gazebo, Cartographer, 키보드 조종을 각각 다른 터미널에서 실행해 로봇을 움직인다. 지도가 그려지면 다른 터미널에서 map.yaml과 map.pgm을 저장한다. 지도 작성이 끝나면 Cartographer는 종료하고, 동일한 월드와 저장한 지도로 Nav2를 실행한다. RViz에서 2D Pose Estimate로 초기 위치와 정면을 지정한 뒤 목표점을 설정한다.',
      code: commands(
        '# 각 새 터미널마다 먼저 실행',
        rosSetup,
        '',
        '# 터미널 A · 장애물 월드',
        'ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py',
        '# 터미널 B · 지도 작성',
        'ros2 launch turtlebot3_cartographer cartographer.launch.py use_sim_time:=True',
        '# 터미널 C · 키보드 주행',
        'ros2 run turtlebot3_teleop teleop_keyboard',
        '# 터미널 D · 지도 저장',
        'ros2 run nav2_map_server map_saver_cli -f "$HOME/map" --ros-args -p save_map_timeout:=10.0',
        'ls -lh "$HOME/map.yaml" "$HOME/map.pgm"',
        '# 지도 작성 종료 후 별도 터미널에서 Nav2 실행',
        'ros2 launch turtlebot3_navigation2 navigation2.launch.py use_sim_time:=True map:="$HOME/map.yaml"',
      ),
    },
    {
      title: 'Raspberry Pi에서 /scan을 확인하는 순서',
      shell: 'Raspberry Pi와 PC의 Ubuntu',
      text: '같은 네트워크에 연결하고 자신의 계정과 로봇 IP로 접속한다. Pi에서 ROS 2 Humble과 TurtleBot3 bringup이 설치된 상태를 전제로 한다. Pi와 PC에서 ROS_DOMAIN_ID를 맞추고, LDS_MODEL은 실제로 연결한 LiDAR 모델로 지정한다. /scan 확인은 먼저 Pi에서, 그다음 PC에서 한다.',
      code: commands(
        '# Raspberry Pi · 로봇 실행',
        'source /opt/ros/humble/setup.bash',
        'export TURTLEBOT3_MODEL=burger',
        'export LDS_MODEL=LDS-01  # 실제 장비가 LDS-01일 때만 이 값 사용',
        'export ROS_DOMAIN_ID=30',
        'export ROS_LOCALHOST_ONLY=0',
        'ros2 pkg prefix turtlebot3_bringup',
        'ros2 launch turtlebot3_bringup robot.launch.py',
        '',
        '# Pi의 두 번째 터미널과 PC에서 각각 확인',
        'source /opt/ros/humble/setup.bash',
        'export ROS_DOMAIN_ID=30',
        'export ROS_LOCALHOST_ONLY=0',
        'ros2 topic list',
        'ros2 topic echo /scan --once',
      ),
    },
  ],
  mujoco: [
    {
      title: '완성 데모 다운로드와 실행',
      shell: 'Windows PowerShell',
      text: '아래에서 SO-101 데모 ZIP을 내려받고 완전히 푼다. 64비트 Python 3.12와 Python Launcher를 설치한 뒤 압축을 푼 SO101_Demo 폴더에서 실행한다. INSTALL.bat가 저장된 requirements.txt를 사용해 프로젝트 가상환경과 의존성을 만든다. 첫 데모에는 별도 모델 다운로드나 학습이 필요하지 않다.',
      code: commands(
        'py -3.12 --version',
        '.\\INSTALL.bat',
        '.\\RUN_DEMO.bat',
        '',
        '# GUI 없이 고정 조건 검증',
        '.\\.venv\\Scripts\\python.exe run_demo.py --condition nominal --headless',
      ),
    },
    {
      title: '학습용 가상환경과 원본 로봇 모델 준비',
      shell: 'Windows PowerShell',
      text: '데모 재생과 별도로 코드를 실습할 때만 실행한다. 연습 코드 ZIP은 C:\\PBR에 풀고 Git과 64비트 Python 3.12를 준비한다. 이 프로젝트의 view_lift_scene.py에는 C:\\PBR 경로가 기록돼 있다. 다른 경로를 쓰려면 해당 스크립트의 경로를 바꾼다.',
      code: commands(
        'New-Item -ItemType Directory -Force C:\\PBR | Out-Null',
        'Set-Location C:\\PBR',
        'py -3.12 -m venv .venv',
        '.\\.venv\\Scripts\\Activate.ps1',
        'python -m pip install --upgrade pip',
        'python -m pip install mujoco==3.12.0 gymnasium==1.3.0 stable-baselines3==2.9.0',
        'python -c "import mujoco, gymnasium, stable_baselines3; print(\'OK\')"',
        'git clone https://github.com/TheRobotStudio/SO-ARM100.git',
        'New-Item -ItemType Directory -Force .\\rl\\SO101 | Out-Null',
        'Copy-Item .\\SO-ARM100\\Simulation\\SO101\\* .\\rl\\SO101\\ -Recurse -Force',
        'python inspect_so101.py',
      ),
    },
    {
      title: '장면 확인부터 SAC까지',
      shell: 'Windows PowerShell',
      text: '연습 파일의 위치를 옮기지 않고, 먼저 뷰어에 노란 팔과 블록이 나오는지 확인한다. 관절과 그리퍼를 단독으로 검사한 뒤 Gymnasium 환경 검사, 2만 스텝 도달 학습, 저장 모델 평가를 차례로 진행한다.',
      code: commands(
        'Set-Location C:\\PBR',
        '.\\.venv\\Scripts\\Activate.ps1',
        'Set-Location .\\rl',
        'python view_lift_scene.py',
        'python all_joint_test.py',
        'python gripper_test.py',
        'python check_env.py',
        'python train_reach.py --steps 20000',
        'python eval_reach.py',
      ),
    },
  ],
  'arm-build': [
    {
      title: 'LeRobot과 Feetech 연결 도구 설치',
      shell: 'Windows PowerShell · Miniforge 설치 후',
      text: 'Python 3.12 기반 LeRobot 환경을 만든다. SO-101용 Feetech 의존성을 설치한 다음 팔의 USB 포트를 하나씩 찾아 기록한다. COM3과 COM5는 아래 예시이며 자신의 장비에서 확인한 포트를 사용한다.',
      code: commands(
        'conda create -y -n lerobot python=3.12',
        'conda activate lerobot',
        'python -m pip install "lerobot[feetech]"',
        'lerobot-find-port',
      ),
    },
    {
      title: '모터 ID 설정 후 리더·팔로워 원격조종',
      shell: 'Windows PowerShell',
      text: '첫 조립 때는 장비의 안내에 따라 각 모터의 ID를 부여한다. 두 팔을 보정한 뒤, 충돌할 물건이 없는 작업 공간에서 리더를 작게 움직여 팔로워의 방향을 확인한다.',
      code: commands(
        '# 실제 팔로워·리더 포트로 바꿔 사용',
        'lerobot-setup-motors --robot.type=so101_follower --robot.port=COM3',
        'lerobot-setup-motors --teleop.type=so101_leader --teleop.port=COM5',
        'lerobot-teleoperate --robot.type=so101_follower --robot.port=COM3 --robot.id=my_follower --teleop.type=so101_leader --teleop.port=COM5 --teleop.id=my_leader --display_data=true',
      ),
    },
  ],
};

export const officialGuides = {
  mujoco: [['MuJoCo Python 설치 문서', 'https://mujoco.readthedocs.io/en/stable/python.html']],
  'turtlebot-navigation': [
    ['Microsoft WSL 명령어', 'https://learn.microsoft.com/en-us/windows/wsl/basic-commands'],
    ['ROBOTIS TurtleBot3 설치 가이드', 'https://emanual.robotis.com/docs/en/platform/turtlebot3/quick-start/'],
    ['ROBOTIS TurtleBot3 시뮬레이션 가이드', 'https://emanual.robotis.com/docs/en/platform/turtlebot3/simulation/'],
  ],
  'arm-build': [['Hugging Face LeRobot 설치 문서', 'https://huggingface.co/docs/lerobot/installation']],
};
