export const sourceCode = {
  "arm-build": {
    "label": "SO-101·OMX 실기기 명령",
    "file": "so101-notion-commands.md",
    "groups": [
      {
        "title": "SO-101 포트와 원격조종",
        "blocks": [
          {
            "title": "입력 도구 설치",
            "number": 1,
            "code": "pip install evdev",
            "language": "powershell"
          },
          {
            "title": "가상환경 선택과 포트 검색",
            "number": 2,
            "code": "conda activate lerobot\nlerobot-find-port",
            "language": "powershell"
          },
          {
            "title": "리더와 팔로워 연결",
            "number": 3,
            "code": "lerobot-teleoperate --robot.type=so101_follower --robot.port=COM3 --robot.id=my_follower --teleop.type=so101_leader --teleop.port=COM5 --teleop.id=my_leader",
            "language": "powershell"
          },
          {
            "title": "모터 인식 오류 기록",
            "number": 4,
            "code": "(lerobot) C:\\Users\\<USER>\nINFO 2026-10-28 10:56:48 eoperate.py:255 {'display_compressed_images': False,\n 'display_data': False,\n 'display_ip': None,\n 'display_mode': 'rerun',\n 'display_port': None,\n 'fps': 60,\n 'robot': {'calibration_dir': None,\n           'cameras': {},\n           'disable_torque_on_disconnect': True,\n           'id': 'my_follower',\n           'max_relative_target': None,\n           'num_read_retries': 2,\n           'port': 'COM3',\n           'position_d_coefficient': 32,\n           'position_i_coefficient': 0,\n           'position_p_coefficient': 16,\n           'use_degrees': True},\n 'teleop': {'calibration_dir': None,\n            'id': 'my_leader',\n            'num_read_retries': 2,\n            'port': 'COM5',\n            'use_degrees': True},\n 'teleop_time_s': None}\nTraceback (most recent call last):\n  File \"<frozen runpy>\", line 198, in _run_module_as_main\n  File \"<frozen runpy>\", line 88, in _run_code\n  File \"C:\\anaconda3\\envs\\lerobot\\Scripts\\lerobot-teleoperate.exe\\__main__.py\", line 5, in <module>\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\scripts\\lerobot_teleoperate.py\", line 297, in main\n    teleoperate()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\configs\\parser.py\", line 436, in wrapper_inner\n    response = fn(cfg, *args, **kwargs)\n               ^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\scripts\\lerobot_teleoperate.py\", line 270, in teleoperate\n    teleop.connect()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\utils\\decorators.py\", line 39, in wrapper\n    return func(self, *args, **kwargs)\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\teleoperators\\so_leader\\so_leader.py\", line 70, in connect\n    self.bus.connect()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\utils\\decorators.py\", line 39, in wrapper\n    return func(self, *args, **kwargs)\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\motors_bus.py\", line 526, in connect\n    self._connect(handshake)\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\motors_bus.py\", line 535, in _connect\n    self._handshake()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\feetech\\feetech.py\", line 156, in _handshake\n    self._assert_motors_exist()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\motors_bus.py\", line 502, in _assert_motors_exist\n    raise RuntimeError(\"\\n\".join(error_lines))\nRuntimeError: FeetechMotorsBus motor check failed on port 'COM5':\n\nMissing motor IDs:\n  - 1 (expected model: 777)\n  - 2 (expected model: 777)\n  - 3 (expected model: 777)\n  - 4 (expected model: 777)\n  - 5 (expected model: 777)\n  - 6 (expected model: 777)\n\nFull expected motor list (id: model_number):\n{1: 777, 2: 777, 3: 777, 4: 777, 5: 777, 6: 777}\n\nFull found motor list (id: model_number):\n{}",
            "language": "text"
          },
          {
            "title": "시각화와 함께 원격조종",
            "number": 5,
            "code": "lerobot-teleoperate --robot.type=so101_follower --robot.port=COM3 --robot.id=my_follower --teleop.type=so101_leader --teleop.port=COM5 --teleop.id=my_leader --display_data=true",
            "language": "powershell"
          }
        ]
      },
      {
        "title": "LeLab 및 포트 오류 예시",
        "blocks": [
          {
            "title": "LeLab 설치와 실행",
            "number": 6,
            "code": "conda install -c conda-forge uv\nuv tool install git+https://github.com/huggingface/leLab.git && lelab\nuv tool update-shell\nlelab",
            "language": "powershell"
          },
          {
            "title": "포트 식별 오류 기록",
            "number": 7,
            "code": "(lerobot) C:\\Users\\<USER>\nFinding all available ports for the MotorsBus.\nPorts before disconnecting: ['COM3', 'COM5']\nRemove the USB cable from your MotorsBus and press Enter when done.\n\nTraceback (most recent call last):\n  File \"<frozen runpy>\", line 198, in _run_module_as_main\n  File \"<frozen runpy>\", line 88, in _run_code\n  File \"C:\\anaconda3\\envs\\lerobot\\Scripts\\lerobot-find-port.exe\\__main__.py\", line 5, in <module>\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\scripts\\lerobot_find_port.py\", line 68, in main\n    find_port()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\scripts\\lerobot_find_port.py\", line 62, in find_port\n    raise OSError(f\"Could not detect the port. No difference was found ({ports_diff}).\")\nOSError: Could not detect the port. No difference was found ([]).\n\n(lerobot) C:\\Users\\<USER>\nINFO 2026-11-11 10:56:04 eoperate.py:255 {'display_compressed_images': False,\n 'display_data': False,\n 'display_ip': None,\n 'display_mode': 'rerun',\n 'display_port': None,\n 'fps': 60,\n 'robot': {'calibration_dir': None,\n           'cameras': {},\n           'disable_torque_on_disconnect': True,\n           'id': 'my_follower',\n           'max_relative_target': None,\n           'num_read_retries': 2,\n           'port': 'COM3',\n           'position_d_coefficient': 32,\n           'position_i_coefficient': 0,\n           'position_p_coefficient': 16,\n           'use_degrees': True},\n 'teleop': {'calibration_dir': None,\n            'id': 'my_leader',\n            'num_read_retries': 2,\n            'port': 'COM5',\n            'use_degrees': True},\n 'teleop_time_s': None}\nTraceback (most recent call last):\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\motors_bus.py\", line 532, in _connect\n    if not self.port_handler.openPort():\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\scservo_sdk\\port_handler.py\", line 25, in openPort\n    return self.setBaudRate(self.baudrate)\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\scservo_sdk\\port_handler.py\", line 49, in setBaudRate\n    return self.setupPort(baud)\n           ^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\scservo_sdk\\port_handler.py\", line 95, in setupPort\n    self.ser = serial.Serial(\n               ^^^^^^^^^^^^^^\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\serial\\serialwin32.py\", line 33, in __init__\n    super(Serial, self).__init__(*args, **kwargs)\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\serial\\serialutil.py\", line 244, in __init__\n    self.open()\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\serial\\serialwin32.py\", line 80, in open\n    self._reconfigure_port()\n  File \"C:\\anaconda3\\envs\\lerobot\\Lib\\site-packages\\serial\\serialwin32.py\", line 222, in _reconfigure_port\n    raise SerialException(\nserial.serialutil.SerialException: Cannot configure port, something went wrong. Original message: PermissionError(13, '시스템에 부착된 장치가 작동하지 않습니다.', None, 31)\n\nThe above exception was the direct cause of the following exception:\n\nTraceback (most recent call last):\n  File \"<frozen runpy>\", line 198, in _run_module_as_main\n  File \"<frozen runpy>\", line 88, in _run_code\n  File \"C:\\anaconda3\\envs\\lerobot\\Scripts\\lerobot-teleoperate.exe\\__main__.py\", line 5, in <module>\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\scripts\\lerobot_teleoperate.py\", line 297, in main\n    teleoperate()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\configs\\parser.py\", line 436, in wrapper_inner\n    response = fn(cfg, *args, **kwargs)\n               ^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\scripts\\lerobot_teleoperate.py\", line 270, in teleoperate\n    teleop.connect()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\utils\\decorators.py\", line 39, in wrapper\n    return func(self, *args, **kwargs)\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\teleoperators\\so_leader\\so_leader.py\", line 70, in connect\n    self.bus.connect()\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\utils\\decorators.py\", line 39, in wrapper\n    return func(self, *args, **kwargs)\n           ^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\motors_bus.py\", line 526, in connect\n    self._connect(handshake)\n  File \"C:\\Users\\<USER>\\lerobot\\src\\lerobot\\motors\\motors_bus.py\", line 537, in _connect\n    raise ConnectionError(\nConnectionError:\nCould not connect on port 'COM5'. Make sure you are using the correct port.\nTry running `lerobot-find-port`",
            "language": "text"
          }
        ]
      },
      {
        "title": "OMX와 WSL 장치 연결",
        "blocks": [
          {
            "title": "OMX용 의존성과 모터 설정",
            "number": 8,
            "code": "pip install lerobot[dynamixel]\nlerobot-setup-motors --robot.type=omx_follower --robot.port=COM7",
            "language": "powershell"
          },
          {
            "title": "WSL USB 연결",
            "number": 9,
            "code": "winget install --interactive --exact dorssel.usbipd-win\n\nusbipd list\n\nusbipd bind --busid 5-2\nusbipd bind --busid 5-3\nusbipd attach --wsl --busid 5-2\nusbipd attach --wsl --busid 5-3",
            "language": "powershell"
          },
          {
            "title": "USB 장치 목록 예시",
            "number": 10,
            "code": "usb-ROBOTIS_OpenRB-150_<DEVICE_SERIAL>-if00\nusb-ROBOTIS_OpenRB-150_<DEVICE_SERIAL>-if00",
            "language": "text"
          },
          {
            "title": "OpenMANIPULATOR 소스 받기",
            "number": 11,
            "code": "cd $HOME\ngit clone https://github.com/ROBOTIS-GIT/open_manipulator",
            "language": "bash"
          },
          {
            "title": "OMX 컨테이너 시작",
            "number": 12,
            "code": "cd $HOME/open_manipulator/docker\n./container.sh start",
            "language": "bash"
          },
          {
            "title": "시리얼 장치 탐색",
            "number": 13,
            "code": "ls -al /dev/serial/by-id/",
            "language": "bash"
          }
        ]
      }
    ],
    "count": 13
  },
  "turtlebot-navigation": {
    "label": "TurtleBot 설치·주행 명령",
    "file": "turtlebot-notion-commands.md",
    "groups": [
      {
        "title": "ROS 2 도구와 작업 공간",
        "blocks": [
          {
            "title": "APT 패키지 목록 갱신",
            "number": 1,
            "code": "sudo apt update",
            "language": "bash"
          },
          {
            "title": "Gazebo 패키지 설치",
            "number": 2,
            "code": "sudo apt install -y ros-humble-gazebo-*",
            "language": "bash"
          },
          {
            "title": "Gazebo 버전 확인",
            "number": 3,
            "code": "gazebo --version",
            "language": "bash"
          },
          {
            "title": "Gazebo 버전 출력",
            "number": 4,
            "code": "Gazebo multi-robot simulator, version 11.10.2",
            "language": "text"
          },
          {
            "title": "Cartographer 설치",
            "number": 5,
            "code": "sudo apt install -y ros-humble-cartographer",
            "language": "bash"
          },
          {
            "title": "Cartographer ROS 2 연결 모듈 설치",
            "number": 6,
            "code": "sudo apt install -y ros-humble-cartographer-ros",
            "language": "bash"
          },
          {
            "title": "Navigation2 설치",
            "number": 7,
            "code": "sudo apt install -y ros-humble-navigation2",
            "language": "bash"
          },
          {
            "title": "Nav2 실행 패키지 설치",
            "number": 8,
            "code": "sudo apt install -y ros-humble-nav2-bringup",
            "language": "bash"
          },
          {
            "title": "Git과 colcon 설치",
            "number": 9,
            "code": "sudo apt install -y python3-colcon-common-extensions git",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 10,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "ROS 배포판 확인",
            "number": 11,
            "code": "echo $ROS_DISTRO",
            "language": "bash"
          },
          {
            "title": "ROS 배포판 출력",
            "number": 12,
            "code": "humble",
            "language": "text"
          },
          {
            "title": "TurtleBot3 작업 공간 만들기",
            "number": 13,
            "code": "mkdir -p ~/turtlebot3_ws/src",
            "language": "bash"
          },
          {
            "title": "소스 폴더로 이동",
            "number": 14,
            "code": "cd ~/turtlebot3_ws/src",
            "language": "bash"
          },
          {
            "title": "현재 경로 확인",
            "number": 15,
            "code": "pwd",
            "language": "bash"
          },
          {
            "title": "현재 경로 출력",
            "number": 16,
            "code": "/home/<USER>/turtlebot3_ws/src",
            "language": "text"
          },
          {
            "title": "DynamixelSDK 받기",
            "number": 17,
            "code": "git clone -b humble https://github.com/ROBOTIS-GIT/DynamixelSDK.git",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 메시지 정의 받기",
            "number": 18,
            "code": "git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3_msgs.git",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 패키지 받기",
            "number": 19,
            "code": "git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3.git",
            "language": "bash"
          },
          {
            "title": "시뮬레이션 패키지 받기",
            "number": 20,
            "code": "git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3_simulations.git",
            "language": "bash"
          },
          {
            "title": "다운로드한 폴더 확인",
            "number": 21,
            "code": "ls",
            "language": "bash"
          },
          {
            "title": "다운로드한 폴더 목록",
            "number": 22,
            "code": "DynamixelSDK \nturtlebot3  \nturtlebot3_msgs  \nturtlebot3_simulations",
            "language": "text"
          },
          {
            "title": "작업 공간으로 이동",
            "number": 23,
            "code": "cd ~/turtlebot3_ws",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 24,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 작업 공간 빌드",
            "number": 25,
            "code": "colcon build --symlink-install",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 26,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 27,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "Burger 모델 선택",
            "number": 28,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 29,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          }
        ]
      },
      {
        "title": "Gazebo 실행과 키보드 조종",
        "blocks": [
          {
            "title": "Gazebo 빈 월드 실행",
            "number": 30,
            "code": "ros2 launch turtlebot3_gazebo empty_world.launch.py",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 31,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 32,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "Burger 모델 선택",
            "number": 33,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 34,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "키보드 주행 패키지 선택",
            "number": 35,
            "code": "ros2 run turtlebot3_teleop",
            "language": "bash"
          },
          {
            "title": "키보드 주행 실행 파일 이름",
            "number": 36,
            "code": "teleop_keyboard",
            "language": "bash"
          }
        ]
      },
      {
        "title": "Cartographer 지도 작성",
        "blocks": [
          {
            "title": "작업 공간으로 이동",
            "number": 37,
            "code": "cd ~/turtlebot3_ws",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 38,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 39,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "Burger 모델 선택",
            "number": 40,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 41,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "지도 작성용 Gazebo 월드 실행",
            "number": 42,
            "code": "ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py",
            "language": "bash"
          },
          {
            "title": "작업 공간으로 이동",
            "number": 43,
            "code": "cd ~/turtlebot3_ws",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 44,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 45,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "Burger 모델 선택",
            "number": 46,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 47,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "Cartographer SLAM 실행",
            "number": 48,
            "code": "ros2 launch turtlebot3_cartographer cartographer.launch.py use_sim_time:=True",
            "language": "bash"
          },
          {
            "title": "작업 공간으로 이동",
            "number": 49,
            "code": "cd ~/turtlebot3_ws",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 50,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 51,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          }
        ]
      },
      {
        "title": "지도 파일 저장과 확인",
        "blocks": [
          {
            "title": "Burger 모델 선택",
            "number": 52,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 53,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "지도 작성을 위한 키보드 조종",
            "number": 54,
            "code": "ros2 run turtlebot3_teleop teleop_keyboard",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 55,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 56,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 57,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "지도 파일 저장",
            "number": 58,
            "code": "ros2 run nav2_map_server map_saver_cli -f ~/map --ros-args -p save_map_timeout:=10.0",
            "language": "bash"
          },
          {
            "title": "map.yaml과 map.pgm 확인",
            "number": 59,
            "code": "ls -lh ~/map.pgm ~/map.yaml",
            "language": "bash"
          },
          {
            "title": "지도 파일 저장 결과",
            "number": 60,
            "code": "-rw-r--r-- 1 <USER> <GROUP> 16K Oct 28 11:04 /home/<USER>/map.pgm\n-rw-r--r-- 1 <USER> <GROUP> 121 Oct 28 11:04 /home/<USER>/map.yaml",
            "language": "text"
          }
        ]
      },
      {
        "title": "Navigation2 실행",
        "blocks": [
          {
            "title": "작업 공간으로 이동",
            "number": 61,
            "code": "cd ~/turtlebot3_ws",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 62,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 63,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "Burger 모델 선택",
            "number": 64,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 65,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "자율주행용 Gazebo 월드 실행",
            "number": 66,
            "code": "ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py",
            "language": "bash"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 67,
            "code": "source /opt/ros/humble/setup.bash",
            "language": "bash"
          },
          {
            "title": "TurtleBot3 오버레이 불러오기",
            "number": 68,
            "code": "source ~/turtlebot3_ws/install/setup.bash",
            "language": "bash"
          },
          {
            "title": "Burger 모델 선택",
            "number": 69,
            "code": "export TURTLEBOT3_MODEL=burger",
            "language": "bash"
          },
          {
            "title": "ROS 도메인 설정",
            "number": 70,
            "code": "export ROS_DOMAIN_ID=30",
            "language": "bash"
          },
          {
            "title": "저장한 지도로 Nav2 실행",
            "number": 71,
            "code": "ros2 launch turtlebot3_navigation2 navigation2.launch.py use_sim_time:=True map:=$HOME/map.yaml",
            "language": "bash"
          }
        ]
      },
      {
        "title": "Raspberry Pi 실기기 연결",
        "blocks": [
          {
            "title": "Pi 빌드와 USB 도구 설치",
            "number": 75,
            "code": "sudo apt install -y git python3-argcomplete python3-colcon-common-extensions libboost-system-dev build-essential libudev-dev",
            "language": "bash"
          },
          {
            "title": "Pi 빌드 도구 확인용 설치 명령",
            "number": 76,
            "code": "sudo apt install -y git python3-argcomplete python3-colcon-common-extensions libboost-system-dev build-essential libudev-dev",
            "language": "bash"
          },
          {
            "title": "Pi의 LiDAR와 모터 패키지 설치",
            "number": 77,
            "code": "sudo apt install -y ros-humble-hls-lfcd-lds-driver ros-humble-turtlebot3-msgs ros-humble-dynamixel-sdk ros-humble-xacro",
            "language": "bash"
          },
          {
            "title": "네트워크 설정 백업과 편집",
            "number": 78,
            "code": "sudo cp -n /etc/netplan/50-cloud-init.yaml /etc/netplan/50-cloud-init.yaml.bak\nsudo nano /etc/netplan/50-cloud-init.yaml",
            "language": "bash"
          },
          {
            "title": "Pi에 SSH 연결",
            "number": 79,
            "code": "ssh <ROBOT_USER>@<ROBOT_IP>",
            "language": "bash"
          },
          {
            "title": "실기기 모델과 LiDAR 환경 설정",
            "number": 80,
            "code": "source /opt/ros/humble/setup.bash\nexport TURTLEBOT3_MODEL=burger\nexport LDS_MODEL=LDS-01\nexport ROS_DOMAIN_ID=30\nexport ROS_LOCALHOST_ONLY=0",
            "language": "bash"
          },
          {
            "title": "bringup 패키지 위치 확인",
            "number": 81,
            "code": "ros2 pkg prefix turtlebot3_bringup",
            "language": "bash"
          },
          {
            "title": "실기기 bringup 시작",
            "number": 82,
            "code": "ros2 launch turtlebot3_bringup robot.launch.py",
            "language": "bash"
          }
        ]
      },
      {
        "title": "PC의 WSL과 ROS 토픽 점검",
        "blocks": [
          {
            "title": "WSL 배포판 목록 확인",
            "number": 83,
            "code": "wsl -l -v",
            "language": "powershell"
          },
          {
            "title": "ROS 2 환경 불러오기",
            "number": 84,
            "code": "source /opt/ros/humble/setup.bash\nexport TURTLEBOT3_MODEL=burger\nexport ROS_DOMAIN_ID=30\nexport ROS_LOCALHOST_ONLY=0",
            "language": "bash"
          },
          {
            "title": "Pi 연결과 ROS 토픽 확인",
            "number": 85,
            "code": "ping -c 4 <ROBOT_IP>\nros2 daemon stop\nros2 topic list",
            "language": "bash"
          },
          {
            "title": "WSL 버전 확인",
            "number": 86,
            "code": "wsl --version",
            "language": "powershell"
          },
          {
            "title": "Windows 버전 확인",
            "number": 87,
            "code": "Get-ComputerInfo | Select-Object WindowsProductName, OsVersion, OsBuildNumber",
            "language": "powershell"
          },
          {
            "title": "WSL 설정 파일 열기",
            "number": 88,
            "code": "notepad \"$env:USERPROFILE\\.wslconfig\"",
            "language": "powershell"
          },
          {
            "title": "WSL 미러 네트워크 설정",
            "number": 89,
            "code": "[wsl2]\nnetworkingMode=mirrored",
            "language": "ini"
          },
          {
            "title": "Pi에서 토픽 다시 확인",
            "number": 90,
            "code": "ssh <ROBOT_USER>@<ROBOT_IP>\nsource /opt/ros/humble/setup.bash\nexport ROS_DOMAIN_ID=30\nexport ROS_LOCALHOST_ONLY=0\nros2 topic list",
            "language": "bash"
          }
        ]
      }
    ],
    "count": 87
  },
  "mujoco": {
    "label": "SO-101 MuJoCo 학습 코드",
    "file": "mujoco-notion-code.md",
    "groups": [
      {
        "title": "Python 환경 확인",
        "blocks": [
          {
            "number": 1,
            "code": "cd C:\\PBR\n.\\.venv\\Scripts\\Activate.ps1",
            "title": "가상환경 활성화",
            "language": "powershell"
          },
          {
            "number": 2,
            "code": "(.venv) PS C:\\PBR> <=== 이렇게 뜨면 됨",
            "title": "PowerShell 활성화 출력",
            "language": "text"
          },
          {
            "number": 3,
            "code": "python -c \"import mujoco, gymnasium, stable_baselines3; print('OK')\"",
            "title": "설치한 Python 패키지 확인",
            "language": "powershell"
          }
        ]
      },
      {
        "title": "모델 검사와 장면 구성",
        "blocks": [
          {
            "number": 4,
            "code": "inspect_so101.py",
            "title": "모델 검사 파일 이름",
            "language": "text"
          },
          {
            "title": "inspect_so101.py",
            "number": 5,
            "code": "from pathlib import Path\nimport mujoco\n\n\nMODEL_PATH = (\n    Path(__file__).parent\n    / \"SO-ARM100\"\n    / \"Simulation\"\n    / \"SO101\"\n    / \"scene.xml\"\n)\n\nmodel = mujoco.MjModel.from_xml_path(str(MODEL_PATH))\n\nprint(\"MODEL:\", MODEL_PATH)\nprint()\nprint(\"nq =\", model.nq)\nprint(\"nv =\", model.nv)\nprint(\"nu =\", model.nu)\n\nprint(\"\\n=== JOINTS ===\")\nfor i in range(model.njnt):\n    name = mujoco.mj_id2name(\n        model,\n        mujoco.mjtObj.mjOBJ_JOINT,\n        i\n    )\n\n    print(\n        i,\n        name,\n        \"range =\",\n        model.jnt_range[i]\n    )\n\nprint(\"\\n=== ACTUATORS ===\")\nfor i in range(model.nu):\n    name = mujoco.mj_id2name(\n        model,\n        mujoco.mjtObj.mjOBJ_ACTUATOR,\n        i\n    )\n\n    print(\n        i,\n        name,\n        \"ctrlrange =\",\n        model.actuator_ctrlrange[i]\n    )\n\nprint(\"\\n=== SITES ===\")\nfor i in range(model.nsite):\n    name = mujoco.mj_id2name(\n        model,\n        mujoco.mjtObj.mjOBJ_SITE,\n        i\n    )\n\n    print(i, name)",
            "language": "python"
          },
          {
            "number": 6,
            "code": "shoulder_pan   -1.91986 ~  1.91986\nshoulder_lift  -1.74533 ~  1.74533\nelbow_flex     -1.69    ~  1.69\nwrist_flex     -1.65806 ~  1.65806\nwrist_roll     -2.74385 ~  2.84121\ngripper        -0.17453 ~  1.74533",
            "title": "관절과 액추에이터 범위",
            "language": "text"
          },
          {
            "number": 7,
            "code": "gripperframe",
            "title": "그리퍼 기준점 이름",
            "language": "text"
          },
          {
            "number": 8,
            "code": "cd C:\\PBR\n\nNew-Item -ItemType Directory -Force C:\\PBR\\rl\n\nCopy-Item `\n    -Recurse `\n    -Force `\n    C:\\PBR\\SO-ARM100\\Simulation\\SO101 `\n    C:\\PBR\\rl\\SO101",
            "title": "연습용 모델 복사",
            "language": "powershell"
          },
          {
            "number": 9,
            "code": "C:\\PBR\n│\n├─ .venv\n├─ SO-ARM100\n├─ inspect_so101.py\n│\n└─ rl\n   └─ SO101\n      ├─ assets\n      ├─ scene.xml\n      ├─ so101_new_calib.xml\n      ├─ so101_new_calib.urdf\n      └─ ...",
            "title": "프로젝트 폴더 구조",
            "language": "text"
          },
          {
            "number": 10,
            "code": "lift_scene.xml",
            "title": "장면 설정 파일 이름",
            "language": "text"
          },
          {
            "title": "lift_scene.xml",
            "number": 11,
            "code": "<mujoco model=\"so101_lift\">\n\n    <include file=\"so101_new_calib.xml\"/>\n\n    <option\n        timestep=\"0.002\"\n        gravity=\"0 0 -9.81\"\n    />\n\n    <visual>\n        <headlight\n            diffuse=\"0.8 0.8 0.8\"\n            ambient=\"0.4 0.4 0.4\"\n        />\n\n        <global\n            azimuth=\"140\"\n            elevation=\"-25\"\n        />\n    </visual>\n\n    <worldbody>\n\n        <light\n            pos=\"0 0 3\"\n            dir=\"0 0 -1\"\n            directional=\"true\"\n        />\n\n        <geom\n            name=\"floor\"\n            type=\"plane\"\n            pos=\"0 0 0\"\n            size=\"2 2 0.1\"\n            rgba=\"0.3 0.3 0.3 1\"\n        />\n\n        <body\n            name=\"cube\"\n            pos=\"0.22 0.00 0.020\"\n        >\n\n            <freejoint name=\"cube_joint\"/>\n\n            <geom\n                name=\"cube_geom\"\n                type=\"box\"\n                size=\"0.025 0.015 0.020\"\n                mass=\"0.03\"\n                friction=\"1.0 0.05 0.001\"\n                rgba=\"1 0 0 1\"\n            />\n\n        </body>\n\n    </worldbody>\n\n</mujoco>",
            "language": "xml"
          },
          {
            "number": 12,
            "code": "size=\"0.025 0.015 0.020\"",
            "title": "블록의 반쪽 치수",
            "language": "xml"
          },
          {
            "title": "view_lift_scene.py",
            "number": 13,
            "code": "from pathlib import Path\nimport time\n\nimport mujoco\nimport mujoco.viewer\n\n\nMODEL_PATH = Path(\n    r\"C:\\PBR\\rl\\SO101\\lift_scene.xml\"\n)\n\nmodel = mujoco.MjModel.from_xml_path(\n    str(MODEL_PATH)\n)\n\ndata = mujoco.MjData(model)\n\n\ncube_body_id = mujoco.mj_name2id(\n    model,\n    mujoco.mjtObj.mjOBJ_BODY,\n    \"cube\",\n)\n\n\nprint(\"XML 로드 성공\")\nprint(\"cube body ID:\", cube_body_id)\n\n\nmujoco.mj_forward(\n    model,\n    data\n)\n\n\nprint(\n    \"초기 cube 위치:\",\n    data.xpos[cube_body_id]\n)\n\n\nwith mujoco.viewer.launch_passive(\n    model,\n    data,\n    show_left_ui=True,\n    show_right_ui=True,\n) as viewer:\n\n    viewer.cam.lookat[:] = [\n        0.10,\n        0.00,\n        0.10,\n    ]\n\n    viewer.cam.distance = 0.65\n    viewer.cam.azimuth = 140\n    viewer.cam.elevation = -25\n\n    while viewer.is_running():\n\n        mujoco.mj_step(\n            model,\n            data\n        )\n\n        viewer.sync()\n\n        time.sleep(\n            model.opt.timestep\n        )",
            "language": "python"
          },
          {
            "number": 14,
            "code": "cd C:\\PBR\\rl\npython view_lift_scene.py",
            "title": "장면 뷰어 실행",
            "language": "powershell"
          }
        ]
      },
      {
        "title": "관절·그리퍼·수동 조종",
        "blocks": [
          {
            "title": "all_joint_test.py",
            "number": 15,
            "code": "from pathlib import Path\nimport time\n\nimport mujoco\nimport mujoco.viewer\n\n\nMODEL_PATH = (\n    Path(__file__).parent\n    / \"SO101\"\n    / \"lift_scene.xml\"\n)\n\nmodel = mujoco.MjModel.from_xml_path(str(MODEL_PATH))\ndata = mujoco.MjData(model)\n\n\nACTUATORS = [\n    \"shoulder_pan\",\n    \"shoulder_lift\",\n    \"elbow_flex\",\n    \"wrist_flex\",\n    \"wrist_roll\",\n    \"gripper\",\n]\n\n\nactuator_ids = {}\n\nprint(\"=== ACTUATOR 정보 ===\")\n\nfor name in ACTUATORS:\n\n    actuator_id = mujoco.mj_name2id(\n        model,\n        mujoco.mjtObj.mjOBJ_ACTUATOR,\n        name,\n    )\n\n    if actuator_id == -1:\n        raise RuntimeError(\n            f\"{name} actuator를 찾지 못했습니다.\"\n        )\n\n    actuator_ids[name] = actuator_id\n\n    print(\n        name,\n        \"ID:\",\n        actuator_id,\n        \"range:\",\n        model.actuator_ctrlrange[actuator_id],\n    )\n\n\ndata.ctrl[:] = 0.0\n\n\nwith mujoco.viewer.launch_passive(\n    model,\n    data,\n    show_left_ui=True,\n    show_right_ui=True,\n) as viewer:\n\n    for name in ACTUATORS:\n\n        if not viewer.is_running():\n            break\n\n        print()\n        print(\"========================\")\n        print(\"현재 테스트:\", name)\n        print(\"========================\")\n\n        actuator_id = actuator_ids[name]\n\n        # 해당 관절의 control range\n        low = model.actuator_ctrlrange[\n            actuator_id, 0\n        ]\n\n        high = model.actuator_ctrlrange[\n            actuator_id, 1\n        ]\n\n        # 너무 끝까지 움직이지 않고\n        # 중간 정도만 사용\n        test_positive = high * 0.3\n        test_negative = low * 0.3\n\n        # ---------------------\n        # 중앙\n        # ---------------------\n        print(name, \"-> 0\")\n\n        data.ctrl[actuator_id] = 0.0\n\n        start = time.time()\n\n        while (\n            viewer.is_running()\n            and time.time() - start < 2\n        ):\n\n            mujoco.mj_step(model, data)\n            viewer.sync()\n\n            time.sleep(model.opt.timestep)\n\n        # ---------------------\n        # + 방향\n        # ---------------------\n        print(name, \"->\", test_positive)\n\n        data.ctrl[actuator_id] = test_positive\n\n        start = time.time()\n\n        while (\n            viewer.is_running()\n            and time.time() - start < 2\n        ):\n\n            mujoco.mj_step(model, data)\n            viewer.sync()\n\n            time.sleep(model.opt.timestep)\n\n        # ---------------------\n        # - 방향\n        # ---------------------\n        print(name, \"->\", test_negative)\n\n        data.ctrl[actuator_id] = test_negative\n\n        start = time.time()\n\n        while (\n            viewer.is_running()\n            and time.time() - start < 2\n        ):\n\n            mujoco.mj_step(model, data)\n            viewer.sync()\n\n            time.sleep(model.opt.timestep)\n\n        # 다시 0\n        data.ctrl[actuator_id] = 0.0\n\n\n    print()\n    print(\"모든 actuator 테스트 완료\")\n\n    while viewer.is_running():\n\n        mujoco.mj_step(model, data)\n        viewer.sync()\n\n        time.sleep(model.opt.timestep)",
            "language": "python"
          },
          {
            "number": 16,
            "code": "python all_joint_test.py",
            "title": "관절 시험 실행",
            "language": "powershell"
          },
          {
            "number": 17,
            "code": "shoulder_pan\nshoulder_lift\nelbow_flex\nwrist_flex\nwrist_roll\ngripper",
            "title": "움직임을 확인할 관절",
            "language": "text"
          },
          {
            "title": "gripper_test.py",
            "number": 18,
            "code": "from pathlib import Path\nimport time\n\nimport mujoco\nimport mujoco.viewer\n\n\nMODEL_PATH = (\n    Path(__file__).parent\n    / \"SO101\"\n    / \"lift_scene.xml\"\n)\n\nmodel = mujoco.MjModel.from_xml_path(str(MODEL_PATH))\ndata = mujoco.MjData(model)\n\n\ngripper_id = mujoco.mj_name2id(\n    model,\n    mujoco.mjtObj.mjOBJ_ACTUATOR,\n    \"gripper\",\n)\n\nif gripper_id == -1:\n    raise RuntimeError(\n        \"gripper actuator를 찾지 못했습니다.\"\n    )\n\n\nlow = model.actuator_ctrlrange[\n    gripper_id, 0\n]\n\nhigh = model.actuator_ctrlrange[\n    gripper_id, 1\n]\n\n\nprint(\"gripper actuator ID:\", gripper_id)\nprint(\"gripper control range:\")\nprint(\"LOW :\", low)\nprint(\"HIGH:\", high)\n\n\ndata.ctrl[:] = 0.0\n\n\nwith mujoco.viewer.launch_passive(\n    model,\n    data,\n    show_left_ui=True,\n    show_right_ui=True,\n) as viewer:\n\n    start_time = time.time()\n\n    while viewer.is_running():\n\n        elapsed = (\n            time.time() - start_time\n        ) % 9.0\n\n        # 0~3초\n        if elapsed < 3:\n\n            value = low\n\n            print(\n                \"\\r현재 gripper 값:\",\n                round(float(value), 3),\n                \"      \",\n                end=\"\",\n            )\n\n        # 3~6초\n        elif elapsed < 6:\n\n            value = high\n\n            print(\n                \"\\r현재 gripper 값:\",\n                round(float(value), 3),\n                \"      \",\n                end=\"\",\n            )\n\n        # 6~9초\n        else:\n\n            value = (\n                low + high\n            ) / 2\n\n            print(\n                \"\\r현재 gripper 값:\",\n                round(float(value), 3),\n                \"      \",\n                end=\"\",\n            )\n\n        data.ctrl[\n            gripper_id\n        ] = value\n\n        mujoco.mj_step(\n            model,\n            data\n        )\n\n        viewer.sync()\n\n        time.sleep(\n            model.opt.timestep\n        )",
            "language": "python"
          },
          {
            "number": 19,
            "code": "python gripper_test.py",
            "title": "그리퍼 시험 실행",
            "language": "powershell"
          },
          {
            "number": 20,
            "code": "LOW 값일 때   → 닫힘\nHIGH 값일 때  → 열림",
            "title": "그리퍼 출력 범위",
            "language": "text"
          },
          {
            "title": "manual_control.py",
            "number": 21,
            "code": "from pathlib import Path\nimport time\nimport msvcrt\n\nimport mujoco\nimport mujoco.viewer\nimport numpy as np\n\n\nMODEL_PATH = (\n    Path(__file__).parent\n    / \"SO101\"\n    / \"lift_scene.xml\"\n)\n\n\nGRIPPER_CLOSED = -0.1745\nGRIPPER_OPEN = 1.7453\n\n\nACTUATORS = [\n    \"shoulder_pan\",\n    \"shoulder_lift\",\n    \"elbow_flex\",\n    \"wrist_flex\",\n    \"wrist_roll\",\n    \"gripper\",\n]\n\n\nmodel = mujoco.MjModel.from_xml_path(\n    str(MODEL_PATH)\n)\n\ndata = mujoco.MjData(model)\n\n\n# -----------------------------\n# Actuator ID 찾기\n# -----------------------------\n\nactuator_ids = []\n\nfor name in ACTUATORS:\n\n    actuator_id = mujoco.mj_name2id(\n        model,\n        mujoco.mjtObj.mjOBJ_ACTUATOR,\n        name,\n    )\n\n    if actuator_id == -1:\n        raise RuntimeError(\n            f\"{name} actuator를 찾지 못했습니다.\"\n        )\n\n    actuator_ids.append(actuator_id)\n\n\nactuator_ids = np.array(\n    actuator_ids,\n    dtype=np.int32\n)\n\n\n# -----------------------------\n# Cube / Gripper 위치 확인용\n# -----------------------------\n\ncube_body_id = mujoco.mj_name2id(\n    model,\n    mujoco.mjtObj.mjOBJ_BODY,\n    \"cube\",\n)\n\n\ngripper_site_id = mujoco.mj_name2id(\n    model,\n    mujoco.mjtObj.mjOBJ_SITE,\n    \"gripperframe\",\n)\n\n\nif cube_body_id == -1:\n    raise RuntimeError(\"cube를 찾지 못했습니다.\")\n\n\nif gripper_site_id == -1:\n    raise RuntimeError(\n        \"gripperframe을 찾지 못했습니다.\"\n    )\n\n\n# -----------------------------\n# 제어 범위\n# -----------------------------\n\nctrl_low = model.actuator_ctrlrange[\n    actuator_ids, 0\n]\n\nctrl_high = model.actuator_ctrlrange[\n    actuator_ids, 1\n]\n\n\n# 초기 목표 각도\ntargets = np.zeros(\n    6,\n    dtype=np.float64\n)\n\n# 처음에는 gripper를 완전히 열어둠\ntargets[5] = GRIPPER_OPEN\n\ndata.ctrl[actuator_ids] = targets\n\n\n# 현재 선택된 관절\nselected = 0\n\n# 한 번 키를 누를 때 움직이는 양\nSTEP = 0.05\n\n\ndef print_help():\n\n    print()\n    print(\"========================================\")\n    print(\"SO-101 수동 조종\")\n    print(\"========================================\")\n    print(\"1 : shoulder_pan\")\n    print(\"2 : shoulder_lift\")\n    print(\"3 : elbow_flex\")\n    print(\"4 : wrist_flex\")\n    print(\"5 : wrist_roll\")\n    print(\"6 : gripper\")\n    print()\n    print(\"+ : 선택 관절 +방향\")\n    print(\"- : 선택 관절 -방향\")\n    print()\n    print(\"O : gripper 완전히 열기\")\n    print(\"C : gripper 완전히 닫기\")\n    print()\n    print(\"P : 현재 상태 출력\")\n    print(\"R : 로봇 목표값 초기화\")\n    print(\"Q : 종료\")\n    print(\"========================================\")\n    print()\n\n\ndef print_status():\n\n    cube_pos = data.xpos[\n        cube_body_id\n    ].copy()\n\n    gripper_pos = data.site_xpos[\n        gripper_site_id\n    ].copy()\n\n    distance = np.linalg.norm(\n        cube_pos - gripper_pos\n    )\n\n    print()\n    print(\"------------ 현재 상태 ------------\")\n\n    for i, name in enumerate(ACTUATORS):\n\n        marker = \" <==\" if i == selected else \"\"\n\n        print(\n            f\"{i + 1}. {name:15s} \"\n            f\"{targets[i]: .4f}\"\n            f\"{marker}\"\n        )\n\n    print()\n    print(\n        \"Cube position:\",\n        np.round(cube_pos, 4)\n    )\n\n    print(\n        \"Gripper position:\",\n        np.round(gripper_pos, 4)\n    )\n\n    print(\n        \"Gripper-Cube distance:\",\n        round(float(distance), 4),\n        \"m\"\n    )\n\n    print(\n        \"Cube height:\",\n        round(float(cube_pos[2]), 4),\n        \"m\"\n    )\n\n    print(\"-----------------------------------\")\n    print()\n\n\nprint_help()\n\n\nwith mujoco.viewer.launch_passive(\n    model,\n    data,\n    show_left_ui=True,\n    show_right_ui=True,\n) as viewer:\n\n    viewer.cam.lookat[:] = [\n        0.10,\n        0.0,\n        0.10,\n    ]\n\n    viewer.cam.distance = 0.65\n    viewer.cam.azimuth = 140\n    viewer.cam.elevation = -25\n\n    running = True\n\n    while viewer.is_running() and running:\n\n        # -------------------------\n        # 키보드 입력\n        # -------------------------\n\n        if msvcrt.kbhit():\n\n            key = msvcrt.getch()\n\n            try:\n                key = key.decode(\n                    \"utf-8\"\n                ).lower()\n            except:\n                key = \"\"\n\n            # 관절 선택\n            if key in [\n                \"1\",\n                \"2\",\n                \"3\",\n                \"4\",\n                \"5\",\n                \"6\",\n            ]:\n\n                selected = int(key) - 1\n\n                print(\n                    \"선택:\",\n                    ACTUATORS[selected]\n                )\n\n            # + 방향\n            elif key in [\"+\", \"=\"]:\n\n                targets[selected] += STEP\n\n                targets[selected] = np.clip(\n                    targets[selected],\n                    ctrl_low[selected],\n                    ctrl_high[selected],\n                )\n\n                print(\n                    ACTUATORS[selected],\n                    \"=\",\n                    round(\n                        float(\n                            targets[selected]\n                        ),\n                        4,\n                    ),\n                )\n\n            # - 방향\n            elif key == \"-\":\n\n                targets[selected] -= STEP\n\n                targets[selected] = np.clip(\n                    targets[selected],\n                    ctrl_low[selected],\n                    ctrl_high[selected],\n                )\n\n                print(\n                    ACTUATORS[selected],\n                    \"=\",\n                    round(\n                        float(\n                            targets[selected]\n                        ),\n                        4,\n                    ),\n                )\n\n            # gripper OPEN\n            elif key == \"o\":\n\n                targets[5] = GRIPPER_OPEN\n\n                print(\n                    \"GRIPPER OPEN:\",\n                    GRIPPER_OPEN\n                )\n\n            # gripper CLOSE\n            elif key == \"c\":\n\n                targets[5] = GRIPPER_CLOSED\n\n                print(\n                    \"GRIPPER CLOSE:\",\n                    GRIPPER_CLOSED\n                )\n\n            # 상태 출력\n            elif key == \"p\":\n\n                print_status()\n\n            # 초기화\n            elif key == \"r\":\n\n                targets[:] = 0.0\n\n                targets[5] = (\n                    GRIPPER_OPEN\n                )\n\n                print(\"목표값 초기화\")\n\n            # 종료\n            elif key == \"q\":\n\n                running = False\n\n        # -------------------------\n        # 목표값 적용\n        # -------------------------\n\n        data.ctrl[\n            actuator_ids\n        ] = targets\n\n        # -------------------------\n        # MuJoCo 진행\n        # -------------------------\n\n        mujoco.mj_step(\n            model,\n            data\n        )\n\n        viewer.sync()\n\n        time.sleep(\n            model.opt.timestep\n        )",
            "language": "python"
          },
          {
            "number": 22,
            "code": "========================================\nSO-101 수동 조종\n========================================\n1 : shoulder_pan\n2 : shoulder_lift\n3 : elbow_flex\n4 : wrist_flex\n5 : wrist_roll\n6 : gripper\n\n+ : 선택 관절 +방향\n- : 선택 관절 -방향\n\nO : gripper 완전히 열기\nC : gripper 완전히 닫기\n\nP : 현재 상태 출력\nR : 로봇 목표값 초기화\nQ : 종료\n========================================",
            "title": "수동 조종 키 안내",
            "language": "text"
          }
        ]
      },
      {
        "title": "Gymnasium 환경과 SAC 학습",
        "blocks": [
          {
            "title": "so101_env.py",
            "number": 23,
            "code": "from pathlib import Path\n\nimport gymnasium as gym\nfrom gymnasium import spaces\nimport mujoco\nimport numpy as np\n\n\nclass SO101ReachEnv(gym.Env):\n\n    metadata = {\n        \"render_modes\": []\n    }\n\n    JOINT_NAMES = [\n        \"shoulder_pan\",\n        \"shoulder_lift\",\n        \"elbow_flex\",\n        \"wrist_flex\",\n        \"wrist_roll\",\n        \"gripper\",\n    ]\n\n    ACTUATOR_NAMES = [\n        \"shoulder_pan\",\n        \"shoulder_lift\",\n        \"elbow_flex\",\n        \"wrist_flex\",\n        \"wrist_roll\",\n        \"gripper\",\n    ]\n\n    # 우리가 직접 확인한 값\n    GRIPPER_CLOSED = -0.1745\n    GRIPPER_OPEN = 1.7453\n\n    def __init__(\n        self,\n        randomize_cube=False,\n    ):\n\n        super().__init__()\n        self.randomize_cube = randomize_cube\n\n        # --------------------------------\n        # MuJoCo 모델 로드\n        # --------------------------------\n\n        model_path = (\n            Path(__file__).parent\n            / \"SO101\"\n            / \"lift_scene.xml\"\n        )\n\n        self.model = mujoco.MjModel.from_xml_path(\n            str(model_path)\n        )\n\n        self.data = mujoco.MjData(\n            self.model\n        )\n\n        # MuJoCo timestep = 0.002초라면\n        # 10 step마다 RL action 하나\n        #\n        # 0.002 × 10 = 0.02초\n        # 약 50 Hz\n        self.frame_skip = 10\n\n        self.max_steps = 250\n\n        self.step_count = 0\n\n        # --------------------------------\n        # Joint ID 찾기\n        # --------------------------------\n\n        self.joint_ids = []\n\n        for name in self.JOINT_NAMES:\n\n            joint_id = mujoco.mj_name2id(\n                self.model,\n                mujoco.mjtObj.mjOBJ_JOINT,\n                name,\n            )\n\n            if joint_id == -1:\n                raise RuntimeError(\n                    f\"Joint를 찾지 못함: {name}\"\n                )\n\n            self.joint_ids.append(\n                joint_id\n            )\n\n        # qpos 위치\n        self.qpos_addr = np.array([\n            self.model.jnt_qposadr[j]\n            for j in self.joint_ids\n        ])\n\n        # qvel 위치\n        self.qvel_addr = np.array([\n            self.model.jnt_dofadr[j]\n            for j in self.joint_ids\n        ])\n\n        # --------------------------------\n        # Actuator ID 찾기\n        # --------------------------------\n\n        self.actuator_ids = []\n\n        for name in self.ACTUATOR_NAMES:\n\n            actuator_id = mujoco.mj_name2id(\n                self.model,\n                mujoco.mjtObj.mjOBJ_ACTUATOR,\n                name,\n            )\n\n            if actuator_id == -1:\n                raise RuntimeError(\n                    f\"Actuator를 찾지 못함: {name}\"\n                )\n\n            self.actuator_ids.append(\n                actuator_id\n            )\n\n        self.actuator_ids = np.array(\n            self.actuator_ids\n        )\n\n        # actuator 제한\n        self.ctrl_low = (\n            self.model.actuator_ctrlrange[\n                self.actuator_ids,\n                0\n            ].copy()\n        )\n\n        self.ctrl_high = (\n            self.model.actuator_ctrlrange[\n                self.actuator_ids,\n                1\n            ].copy()\n        )\n\n        # --------------------------------\n        # Cube\n        # --------------------------------\n\n        self.cube_body_id = mujoco.mj_name2id(\n            self.model,\n            mujoco.mjtObj.mjOBJ_BODY,\n            \"cube\",\n        )\n\n        self.cube_joint_id = mujoco.mj_name2id(\n            self.model,\n            mujoco.mjtObj.mjOBJ_JOINT,\n            \"cube_joint\",\n        )\n\n        if self.cube_body_id == -1:\n            raise RuntimeError(\n                \"cube body를 찾지 못했습니다.\"\n            )\n\n        if self.cube_joint_id == -1:\n            raise RuntimeError(\n                \"cube_joint를 찾지 못했습니다.\"\n            )\n\n        self.cube_qpos_addr = (\n            self.model.jnt_qposadr[\n                self.cube_joint_id\n            ]\n        )\n\n        # --------------------------------\n        # End-Effector\n        # --------------------------------\n\n        self.gripper_site_id = mujoco.mj_name2id(\n            self.model,\n            mujoco.mjtObj.mjOBJ_SITE,\n            \"gripperframe\",\n        )\n\n        if self.gripper_site_id == -1:\n            raise RuntimeError(\n                \"gripperframe site를 찾지 못했습니다.\"\n            )\n\n        # --------------------------------\n        # Action\n        # --------------------------------\n        #\n        # [-1, 1] 범위 값 6개\n        #\n\n        self.action_space = spaces.Box(\n            low=-1.0,\n            high=1.0,\n            shape=(6,),\n            dtype=np.float32,\n        )\n\n        # 한 RL step에서 각 관절 target을\n        # 얼마나 변경할 것인지\n        self.delta_scale = np.array(\n            [\n                0.035,\n                0.035,\n                0.040,\n                0.040,\n                0.050,\n                0.080,\n            ],\n            dtype=np.float64,\n        )\n\n        # --------------------------------\n        # Observation\n        # --------------------------------\n        #\n        # joint position       6\n        # joint velocity       6\n        # gripper xyz          3\n        # cube xyz             3\n        # cube-gripper xyz     3\n        #\n        # 총 21\n        #\n\n        self.observation_space = spaces.Box(\n            low=-np.inf,\n            high=np.inf,\n            shape=(21,),\n            dtype=np.float32,\n        )\n\n        self.targets = np.zeros(\n            6,\n            dtype=np.float64,\n        )\n\n        self.prev_distance = 0.0\n\n    # --------------------------------\n    # 로봇 관절 위치\n    # --------------------------------\n\n    def get_joint_positions(self):\n\n        return np.array([\n            self.data.qpos[a]\n            for a in self.qpos_addr\n        ])\n\n    # --------------------------------\n    # 관절 속도\n    # --------------------------------\n\n    def get_joint_velocities(self):\n\n        return np.array([\n            self.data.qvel[a]\n            for a in self.qvel_addr\n        ])\n\n    # --------------------------------\n    # Cube 위치\n    # --------------------------------\n\n    def get_cube_position(self):\n\n        return self.data.xpos[\n            self.cube_body_id\n        ].copy()\n\n    # --------------------------------\n    # Gripper 위치\n    # --------------------------------\n\n    def get_gripper_position(self):\n\n        return self.data.site_xpos[\n            self.gripper_site_id\n        ].copy()\n\n    # --------------------------------\n    # Observation\n    # --------------------------------\n\n    def get_observation(self):\n\n        qpos = self.get_joint_positions()\n\n        qvel = self.get_joint_velocities()\n\n        gripper_pos = (\n            self.get_gripper_position()\n        )\n\n        cube_pos = (\n            self.get_cube_position()\n        )\n\n        relative_pos = (\n            cube_pos - gripper_pos\n        )\n\n        observation = np.concatenate([\n            qpos,\n            qvel,\n            gripper_pos,\n            cube_pos,\n            relative_pos,\n        ])\n\n        return observation.astype(\n            np.float32\n        )\n\n    # --------------------------------\n    # Reset\n    # --------------------------------\n\n    def reset(\n        self,\n        seed=None,\n        options=None,\n    ):\n\n        super().reset(seed=seed)\n\n        mujoco.mj_resetData(\n            self.model,\n            self.data,\n        )\n\n        # 처음 자세\n        start_q = np.array(\n            [\n                0.0,\n                0.0,\n                0.0,\n                0.0,\n                0.0,\n                self.GRIPPER_OPEN,\n            ],\n            dtype=np.float64,\n        )\n\n        # 로봇 관절 초기 위치\n        for value, addr in zip(\n            start_q,\n            self.qpos_addr,\n        ):\n\n            self.data.qpos[\n                addr\n            ] = value\n\n        # --------------------------------\n        # Cube 초기 위치\n        # --------------------------------\n        #\n        # 수동 grasp에 성공했던 위치\n        #\n\n        qadr = self.cube_qpos_addr\n\n        if self.randomize_cube:\n\n            cube_x = float(\n                self.np_random.uniform(\n                    0.20,\n                    0.24,\n                )\n            )\n\n            cube_y = float(\n                self.np_random.uniform(\n                    -0.05,\n                    0.05,\n                )\n            )\n\n        else:\n\n            cube_x = 0.22\n            cube_y = 0.00\n\n\n        self.data.qpos[\n            qadr:qadr + 7\n        ] = np.array([\n            cube_x,\n            cube_y,\n            0.020,\n            1.0,\n            0.0,\n            0.0,\n            0.0,\n        ])\n\n        self.data.qvel[:] = 0.0\n\n        # actuator target\n        self.targets = start_q.copy()\n\n        self.targets = np.clip(\n            self.targets,\n            self.ctrl_low,\n            self.ctrl_high,\n        )\n\n        self.data.ctrl[\n            self.actuator_ids\n        ] = self.targets\n\n        mujoco.mj_forward(\n            self.model,\n            self.data,\n        )\n\n        # cube가 바닥에 안정화될 시간\n        for _ in range(50):\n\n            mujoco.mj_step(\n                self.model,\n                self.data,\n            )\n\n        self.step_count = 0\n\n        gripper_pos = (\n            self.get_gripper_position()\n        )\n\n        cube_pos = (\n            self.get_cube_position()\n        )\n\n        self.prev_distance = float(\n            np.linalg.norm(\n                cube_pos\n                - gripper_pos\n            )\n        )\n\n        observation = (\n            self.get_observation()\n        )\n\n        info = {\n            \"distance\":\n                self.prev_distance\n        }\n\n        return observation, info\n\n    # --------------------------------\n    # Step\n    # --------------------------------\n\n    def step(self, action):\n\n        self.step_count += 1\n\n        action = np.asarray(\n            action,\n            dtype=np.float64,\n        ).copy()\n\n        action = np.clip(\n            action,\n            -1.0,\n            1.0,\n        )\n\n        # 현재 Reach 학습에서는\n        # gripper를 policy가 건드리지 못하게 함\n        action[5] = 0.0\n\n        # 현재 목표값에 delta 추가\n        self.targets += (\n            action\n            * self.delta_scale\n        )\n\n        # actuator limit 적용\n        self.targets = np.clip(\n            self.targets,\n            self.ctrl_low,\n            self.ctrl_high,\n        )\n\n        # gripper는 항상 OPEN\n        self.targets[5] = (\n            self.GRIPPER_OPEN\n        )\n\n        self.data.ctrl[\n            self.actuator_ids\n        ] = self.targets\n\n        # 물리 simulation 진행\n        for _ in range(\n            self.frame_skip\n        ):\n\n            mujoco.mj_step(\n                self.model,\n                self.data,\n            )\n\n        # --------------------------------\n        # 거리 계산\n        # --------------------------------\n\n        gripper_pos = (\n            self.get_gripper_position()\n        )\n\n        cube_pos = (\n            self.get_cube_position()\n        )\n\n        distance = float(\n            np.linalg.norm(\n                cube_pos\n                - gripper_pos\n            )\n        )\n\n        # 이전보다 가까워진 정도\n        progress = (\n            self.prev_distance\n            - distance\n        )\n\n        # --------------------------------\n        # Reward\n        # --------------------------------\n\n        reward = (\n            -5.0 * distance\n            + 20.0 * progress\n            - 0.001\n            * np.sum(action ** 2)\n        )\n\n        # 블록과 3.5cm 이내면 성공\n        success = (\n            distance < 0.035\n        )\n\n        if success:\n\n            reward += 20.0\n\n        self.prev_distance = distance\n\n        terminated = success\n\n        truncated = (\n            self.step_count\n            >= self.max_steps\n        )\n\n        observation = (\n            self.get_observation()\n        )\n\n        info = {\n            \"distance\": distance,\n            \"success\": success,\n            \"gripper_position\":\n                gripper_pos.copy(),\n            \"cube_position\":\n                cube_pos.copy(),\n        }\n\n        return (\n            observation,\n            float(reward),\n            terminated,\n            truncated,\n            info,\n        )",
            "language": "python"
          },
          {
            "title": "check_env.py",
            "number": 24,
            "code": "from stable_baselines3.common.env_checker import check_env\n\nfrom so101_env import SO101ReachEnv\n\n\nenv = SO101ReachEnv()\n\n\nprint(\"=== Gymnasium 환경 검사 시작 ===\")\n\ncheck_env(\n    env,\n    warn=True,\n)\n\nprint(\"=== 환경 검사 통과 ===\")\n\n\nobs, info = env.reset()\n\nprint()\nprint(\"Observation shape:\")\nprint(obs.shape)\n\nprint()\nprint(\"초기 distance:\")\nprint(info[\"distance\"])\n\n\nprint()\nprint(\"Random action 테스트 시작\")\n\n\nfor step in range(1000):\n\n    action = (\n        env.action_space.sample()\n    )\n\n    (\n        obs,\n        reward,\n        terminated,\n        truncated,\n        info,\n    ) = env.step(action)\n\n    if step % 100 == 0:\n\n        print(\n            \"step =\",\n            step,\n            \"| distance =\",\n            round(\n                info[\"distance\"],\n                4\n            ),\n            \"| reward =\",\n            round(\n                reward,\n                4\n            ),\n        )\n\n    if terminated or truncated:\n\n        obs, info = env.reset()\n\n\nprint()\nprint(\"=== Random action 테스트 완료 ===\")",
            "language": "python"
          },
          {
            "number": 25,
            "code": "cd C:\\PBR\\rl\npython check_env.py",
            "title": "학습 환경 검사 실행",
            "language": "powershell"
          },
          {
            "number": 26,
            "code": "=== Gymnasium 환경 검사 시작 ===\n=== 환경 검사 통과 ===\n\nObservation shape:\n(21,)\n\n초기 distance:\n...\n\nRandom action 테스트 시작\n...\n=== Random action 테스트 완료 ===",
            "title": "환경 검사 출력",
            "language": "text"
          },
          {
            "title": "train_reach.py",
            "number": 27,
            "code": "from pathlib import Path\nimport argparse\n\nfrom stable_baselines3 import SAC\nfrom stable_baselines3.common.monitor import Monitor\n\nfrom so101_env import SO101ReachEnv\n\n\n# =============================\n# 명령행 옵션\n# =============================\n\nparser = argparse.ArgumentParser()\n\nparser.add_argument(\n    \"--steps\",\n    type=int,\n    default=20_000,   # 기본값을 2만 step으로 변경\n)\n\nargs = parser.parse_args()\n\n\n# =============================\n# 저장 폴더\n# =============================\n\nROOT = Path(__file__).parent\n\nMODEL_DIR = ROOT / \"models\"\n\nMODEL_DIR.mkdir(\n    exist_ok=True\n)\n\n\n# =============================\n# 환경\n# =============================\n\nenv = SO101ReachEnv(\n    randomize_cube=True\n)\n\nenv = Monitor(env)\n\n\n# =============================\n# SAC\n# =============================\n\nmodel = SAC(\n    policy=\"MlpPolicy\",\n    env=env,\n\n    learning_rate=3e-4,\n\n    buffer_size=200_000,\n\n    learning_starts=5_000,\n\n    batch_size=256,\n\n    gamma=0.99,\n\n    train_freq=1,\n\n    gradient_steps=1,\n\n    verbose=1,\n\n    device=\"auto\",\n)\n\n\n# =============================\n# 저장 경로\n# =============================\n\nsave_path = (\n    MODEL_DIR\n    / \"reach_random_sac\"\n)\n\n\nprint()\nprint(\"=============================\")\nprint(\"SO-101 Random Reach 학습 시작\")\nprint(\"Timesteps:\", args.steps)\nprint(\"=============================\")\nprint()\n\n\n# =============================\n# 학습\n# =============================\n\ntry:\n\n    model.learn(\n        total_timesteps=args.steps\n    )\n\n    print()\n    print(\"정상적으로 학습 완료\")\n\n\nexcept KeyboardInterrupt:\n\n    print()\n    print(\"=============================\")\n    print(\"Ctrl+C 입력\")\n    print(\"학습을 중간 종료합니다.\")\n    print(\"현재까지 학습한 모델을 저장합니다.\")\n    print(\"=============================\")\n\n\nfinally:\n\n    model.save(\n        str(save_path)\n    )\n\n    env.close()\n\n    print()\n    print(\"=============================\")\n    print(\"모델 저장 완료\")\n    print(\n        \"저장:\",\n        str(save_path) + \".zip\"\n    )\n    print(\"=============================\")",
            "language": "python"
          },
          {
            "number": 28,
            "code": "cd C:\\PBR\\rl\npython train_reach.py --steps 20000",
            "title": "SAC 도달 학습 실행",
            "language": "powershell"
          },
          {
            "number": 29,
            "code": "---------------------------------\n| rollout/           |          |\n|    ep_len_mean     | 225      |\n|    ep_rew_mean     | -219     |\n| time/              |          |\n|    episodes        | 44       |\n|    fps             | 54       |\n|    time_elapsed    | 182      |\n|    total_timesteps | 9903     |\n| train/             |          |\n|    actor_loss      | -26.6    |\n|    critic_loss     | 0.29     |\n|    ent_coef        | 0.237    |\n|    ent_coef_loss   | -12.4    |\n|    learning_rate   | 0.0003   |\n|    n_updates       | 4902     |\n---------------------------------",
            "title": "초기 SAC 학습 출력",
            "language": "text"
          },
          {
            "title": "eval_reach.py",
            "number": 30,
            "code": "from pathlib import Path\nimport time\n\nimport numpy as np\nimport mujoco.viewer\n\nfrom stable_baselines3 import SAC\n\nfrom so101_env import SO101ReachEnv\n\n\nROOT = Path(__file__).parent\n\nMODEL_PATH = (\n    ROOT\n    / \"models\"\n    / \"reach_random_sac\"\n)\n\n\n# 블록 위치를 랜덤하게 생성\nenv = SO101ReachEnv(\n    randomize_cube=True\n)\n\n\n# 기존 고정 위치에서 학습했던 모델\nmodel = SAC.load(\n    str(MODEL_PATH)\n)\n\n\nNUM_EPISODES = 10\n\n\nwith mujoco.viewer.launch_passive(\n    env.model,\n    env.data,\n    show_left_ui=True,\n    show_right_ui=True,\n) as viewer:\n\n    viewer.cam.lookat[:] = [\n        0.10,\n        0.0,\n        0.10,\n    ]\n\n    viewer.cam.distance = 0.65\n    viewer.cam.azimuth = 140\n    viewer.cam.elevation = -25\n\n\n    for episode in range(\n        1,\n        NUM_EPISODES + 1\n    ):\n\n        if not viewer.is_running():\n            break\n\n        # 새로운 에피소드\n        # 여기서 cube 위치도 새로 랜덤 생성됨\n        obs, info = env.reset()\n\n        print()\n        print(\n            \"==============================\"\n        )\n\n        print(\n            \"Episode:\",\n            episode\n        )\n\n        print(\n            \"초기 distance:\",\n            round(\n                info[\"distance\"],\n                4\n            )\n        )\n\n        step_count = 0\n\n\n        while viewer.is_running():\n\n            action, _ = model.predict(\n                obs,\n                deterministic=True,\n            )\n\n            (\n                obs,\n                reward,\n                terminated,\n                truncated,\n                info,\n            ) = env.step(action)\n\n            step_count += 1\n\n            viewer.sync()\n\n            time.sleep(\n                env.model.opt.timestep\n                * env.frame_skip\n            )\n\n\n            if terminated or truncated:\n\n                print(\n                    \"success:\",\n                    info[\"success\"]\n                )\n\n                print(\n                    \"최종 distance:\",\n                    round(\n                        info[\"distance\"],\n                        4\n                    )\n                )\n\n                print(\n                    \"cube 위치:\",\n                    np.round(\n                        info[\"cube_position\"],\n                        3\n                    )\n                )\n\n                print(\n                    \"걸린 step:\",\n                    step_count\n                )\n\n                break\n\n\nprint()\nprint(\"==============================\")\nprint(\"10 Episode 평가 완료\")",
            "language": "python"
          },
          {
            "number": 31,
            "code": "python eval_reach.py",
            "title": "저장한 정책 평가",
            "language": "powershell"
          },
          {
            "number": 32,
            "code": "관절 위치       6\n관절 속도       6\n그리퍼 위치 xyz 3\n블록 위치 xyz   3\n블록-그리퍼 상대위치 xyz 3\n-------------------------\n총 21차원",
            "title": "관측 벡터 구성",
            "language": "text"
          },
          {
            "number": 33,
            "code": "a0 = shoulder_pan\na1 = shoulder_lift\na2 = elbow_flex\na3 = wrist_flex\na4 = wrist_roll\na5 = gripper",
            "title": "행동 벡터의 관절 순서",
            "language": "text"
          }
        ]
      },
      {
        "title": "파지 및 위치 랜덤화 개발 이력",
        "blocks": [
          {
            "number": 34,
            "code": "1. 초기 강화학습 및 그리퍼 제어 개선 (V1~V9)\nV1: 기본 LIFT 보상 설계. 그리퍼가 거의 닫히지 않는 문제 발생.\nV2: 그리퍼 닫힘 보상 강화. 시작부터 그리퍼를 닫는 문제 발생.\nV3: 물체 접촉 후 닫도록 보상 수정. 여전히 OPEN 동작을 선호.\nV4: 물체와 거리 4cm 이내에서 닫기 보상 적용. 그리퍼 닫힘 불안정.\nV5: 그리퍼를 Absolute Control로 변경. OPEN/CLOSE 반복 진동 발생.\nV6: 그리퍼 제어와 보상 구조 안정화 시도. 안정적인 파지 실패.\nV7: 그리퍼를 느린 Delta Control(action[5] × 0.03)로 변경. 물체 접근은 개선됐지만 닫기가 불안정.\nV8: 거리 4.5cm 밖에서는 OPEN, 안에서는 CLOSE만 허용하는 방식 제안. 실제 적용하지 않음.\nV9: QT-Opt 논문을 참고해 그리퍼를 안정적인 OPEN/CLOSE 방식으로 변경. 접근 진행량·LIFT 진행량·최종 성공 중심의 단순 보상 구조로 재설계.\nV9 이후 물리환경 개선\n\n기존 단일 Convex Hull 충돌 모델의 그리퍼 파지 문제 확인.\nCoACD 기반 복합 충돌 모델로 변경하여 실제 손가락 접촉 형태 개선.\nMuJoCo noslip_iterations=3 적용으로 물체 미끄러짐 감소.\n성공 가능한 Pregrasp 자세와 Teacher LIFT/HOLD 궤적 확보.\n검증된 물리환경에서 물체를 약 8.5cm 들어 올리고 3초 유지하는 동작 재현.\n\n2. 모방학습 및 신경망 안정화 (V10~V19)\nV10: 성공 궤적을 이용한 SAC Actor 기반 행동 모방학습(BC) 도입. Offline 오차는 작았지만 실제 연속 제어에서 관절 명령 폭주.\nV11: 접촉 유지 이력(Contact Streak)을 관측에 추가하고 입력 정규화 Clipping 적용. 초기 안정성은 개선됐지만 연속 제어 실패.\nV12: Grasp-ready 조건을 이용한 Causal Retiming 적용. 불필요한 CLOSE 대기 시간을 제거했지만 관절 명령 누적 오차 지속.\nV13: Arm 제어를 Delta Target에서 Absolute Target 방식으로 변경. 목표 관절각 표현 오차는 감소했으나 실제 제어에서는 폭주.\nV14: 실제 MuJoCo 물리 시뮬레이션으로 CLOSE 주변 Recovery 학습 데이터 추가. Offline 오차는 크게 감소했지만 연속 제어 실패.\nV15: 관절 속도(qvel) 정규화를 데이터 표준편차 대신 물리 기반 Fixed Scale로 변경. 초기 관측 분포 이탈 감소, 제어 폭주는 지속.\nV16: 관절 상태를 Nominal 자세 대비 상대각과 Target Tracking Error로 변경. 관측 중복성은 줄었지만 정책 안정화 실패.\nV17: 검증된 Trajectory Teacher 기반 Safe-DAgger 적용. 3회 학습으로 포화 시점이 늦어졌으나 자율 LIFT 실패.\nV18: Feed-forward Actor를 LSTM Recurrent Actor로 변경. 초기 폭주를 억제하고 자율 GRASP에 성공했으나 LIFT 상승량 부족.\nV19: LIFT 구간 Sequence Oversampling 적용. Elbow 진행량이 일부 증가했지만 5cm LIFT 실패.\n\n3. LIFT 전용 강화학습 개발 (V20~V26)\nV20: Teacher 성공 궤적 기반 Reverse Curriculum SAC 도입. 과도한 상승 보상 때문에 물체를 빠르게 투척하는 행동 학습.\nV21: 5cm 이후 상승 보상을 제한하는 Capped Potential Reward 적용. 보상 구조는 개선됐지만 과격한 관절 명령과 투척 문제 지속.\nV22: Teacher의 실제 관절 이동량을 기준으로 Bounded-Delta Action 적용. 투척 문제를 크게 줄이고 Curriculum Level 1~3 성공. Level 4의 3초 유지 불안정.\nV23: Level 4 초기 높이별 Curriculum 학습 적용. 5cm 상승 및 1초 유지 10/10 성공, 3초 유지 5/10 성공.\nV24: HOLD 구간 Wrist 관절 보호 Guard를 적용한 SAC Fine-Tuning. 3초 유지 성공률을 Balanced 9/10, Paired 18/19까지 개선.\nV25: LIFT Elbow 명령 회귀를 개선하기 위한 Teacher-Action Regularization 제안. 핵심 상태가 Teacher OOD로 판정되어 학습 없이 중단.\nV26: Level 4 초기 상태와 Near-HOLD 상태를 혼합한 SAC Fine-Tuning 적용. 기존 성공 동작이 일부 퇴화하여 개선 실패. V24 모델 유지.\n\n4. 추가 제어 검증 및 최종 성공\nV26 이후에는 모델을 추가 학습하지 않고 기존 V18과 V24를 활용한 제어 조합을 검증했다.\nP0/P15 전체 정책 전환 실험: 기존 성공 동작이 퇴화하여 미채택.\nElbow 관절만 선택적으로 보완하는 제어 실험: LIFT 속도는 개선됐지만 HOLD 안정성 부족으로 미채택.\n최종적으로 V18 GRASP + V24 SAC LIFT/HOLD를 연결한 단일 자율 제어 시스템 채택.",
            "title": "고정 위치 파지 개발 기록",
            "language": "text"
          },
          {
            "number": 35,
            "code": "5. 박스 위치 랜덤화 및 자율 접근 개발 (V27-A~V27-G)\n- V27-A — 기존 V18+V24를 고정하고 박스 X/Y 위치를 ±5mm 범위에서 변경했다. 45개 중 유효 초기 상태는 28개였으며, 엄격한 3초 HOLD는 27/28 성공했다. 나머지 17개는 초기 관통으로 평가에서 제외했다.\n- V27-B — HOME에서 랜덤 박스 위치의 Pregrasp까지 이동하는 Jacobian 기반 IK와 경로 계획을 구현했다. 접근 25/45, 전체 미션 24/45 성공했다.\n- V27-C — Pregrasp 방향 허용 오차를 약 0.231°에서 0.5°·1.0°로 비교했다. 기존 성공 24개를 유지하고 7개를 추가해 전체 미션 31/45를 기록했다.\n- V27-D — 손가락–박스 상대 파지 기하를 보존하는 IK를 개발했다. 위치 오차는 줄었지만 큰 방향 오차가 발생해 전체 미션 2/45에 그쳤다. 미채택했다.\n- V27-E — Jacobian과 SVD로 방향 실패를 분석했다. 파지 위치를 고정하면 국소적으로 제어할 수 있는 독립 회전 조합은 2개였으며, V27-D 목적함수에서 빠진 회전 성분이 주요 문제였다.\n- V27-F — 도달 가능한 회전 공간과 전체 SO(3) 오차를 반영한 IK 보정을 적용했다. 기존 성공 31개를 유지하고 2개를 추가해 개발 위치 33/45에 성공했다.\n- V27-G — 새로운 랜덤 위치 48개에서 V27-C와 V27-F를 비교했다. 두 방식 모두 3초 HOLD 31/48, 접근 안전 조건 포함 28/48이었다. 추가 개선이 없어 V27-F는 미채택했다.\nHOME에서 랜덤 박스에 접근한 뒤 V18 GRASP와 V24 LIFT/HOLD를 연결하는 시스템을 구현했다. 접근은 IK·경로 계획 방식이며, 별도 랜덤 위치의 안전 미션 성공률은 28/48, 약 58.3%였다.\n6. 접근 경로 안전성 및 관절 제어 개선 (V27-H~V27-O)\n- V27-H — 접근 중 Clearance 감소 원인을 분석했다. 계획에서 검사한 경로와 실제 Rate-limited Target 경로가 달랐고, wrist_flex 추종 Overshoot도 확인했다.\n- V27-I — Collision Checking 대상을 실제 Actuator Target 궤적으로 변경했다. 계획·실행 Target 불일치는 0건이었으며, 개발 위치 안전 미션은 30/45 성공했다.\n- V27-J — Geom Pair별 고정 Safety Margin을 검증했다. 위험 경로 1개를 탐지했지만 안전 경로 34개도 모두 차단해 미채택했다.\n- V27-K — 접근 단계·목표 속도·Clearance 구간을 반영한 조건부 Margin을 검증했다. 데이터 부족과 과도한 차단 문제로 미채택했다.\n- V27-L — 최종 접근의 wrist_flex 목표각 변화 속도를 50%로 낮췄다. 추종 오차는 약 36.5% 감소했지만 Clearance 기준을 충족하지 못했다.\n- V27-M — 최종 접근 손목에 Minimum-Jerk 궤적을 적용했다. 위험 위치의 Clearance가 0.099927mm로 기존 0.1mm 기준에 미달했다.\n- V27-N — 손목 오차가 줄어든 뒤에도 남는 Clearance 감소를 분석했다. Shoulder와 Elbow의 잔여 추종 오차가 함께 영향을 주는 것을 확인했다.\n- V27-O — 기존 IK에 결정론적 Multi-start 초기값 탐색을 추가했다. 169개 초기값을 시험했지만 추가 성공은 없었고, 안전 미션 30/45를 유지했다.\n이후 접근 제어의 기준은 V27-C IK와 V27-I 경로 안전 검사로 유지했다.\n7. 랜덤 위치 접근 강화학습 초기 실험 (V28-A)\n- 새로운 APPROACH 전용 정책을 만들고, V27-I를 Teacher로 사용했다.\n- TRAIN 위치 316개에서 안전 접근 성공 궤적 200개를 수집했다. 데이터는 총 85,212 Transitions였다.\n- 41D Observation과 5D Bounded-Delta Action을 사용하는 Feed-forward BC 정책을 20 Epoch 학습했다.\n- BC MSE는 약 0.000986이었지만 실제 Closed-loop 접근은 0/24였다.\n- BC를 초기값으로 SAC를 학습했다. 약 81,000 Step까지 진행됐지만 복구 가능한 마지막 Checkpoint는 75k였고, 목표 100k는 완료하지 못했다.\n- TRAIN에서 BC와 SAC 모두 안전 접근 0/24였다. 별도 TEST에서도 V28 안전 미션은 0/24였으며, 기존 V27-I는 15/24였다.\nV28-A는 미채택했다. Offline 행동 예측 오차가 작아도 실제 연속 제어에서는 오차가 누적되는 문제가 있었다.\n8. 접근 BC 실패 분석 및 개선 실험 (V28-B~V28-J)\n- V28-B — Teacher Action 재생 3/3이 정확히 일치했다. Observation과 Action Mapping은 정상이며, BC의 작은 오차가 Closed-loop에서 증폭되는 것을 확인했다.\n- V28-C — BC가 이탈한 상태에서 Teacher의 안전 복구 시연을 수집했다. 30개 복구와 12,174 Transitions를 추가했지만 안전 접근은 0/24였다. 최초 이탈 중앙값은 22→113.5 Step으로 늦어졌다.\n- V28-D — 실패 직전 안전 상태 72개를 저장하고 복원을 검증했다. Teacher는 52/72 상태를 복구했다. BC에서는 Wrist Target 누적, 실제 관절 초과, Clearance 실패가 확인됐다.\n- V28-E — 새로운 TRAIN 위치에서 후반 안전 복구 데이터를 추가했다. 최초 이탈 중앙값은 191 Step까지 늦어졌고 Wrist Target 초과는 2건으로 줄었다. 안전 접근은 여전히 0/24였고 Timeout은 15건이었다.\n- V28-F — 41D Observation과 Teacher Phase·Waypoint 정보를 분석했다. Phase 정보와 행동 일관성 사이의 연관성은 있었지만, Phase 누락을 실패의 직접 원인으로 확정하지 못했다.\n- V28-G — RL Step과 2ms Physics Step 로그를 추가했다. Timeout 15개 중 13개에서 실제 관절 추종보다 잘못된 Target 수렴이 주요 문제로 나타났다.\n- V28-H — BC에 최종 목표 Target 수렴 보조 손실을 추가했다. 안전 접근은 0/24였고 Clearance 실패와 Target 초과도 개선되지 않아 미채택했다.\n- V28-I — Bounded-Delta Action을 Bounded Absolute-Target Action으로 변경했다. Teacher 재생은 정확했지만 학습 정책은 안전 접근 0/24, 관절 위반 9건, Clearance 실패 15건이었다.\n- V28-J — 절대 목표각 예측 오차와 Slew Limit의 관계를 분석했다. 잘못된 이동 방향과 초기 오차 증폭이 확인됐으며, 높은 Slew 적용률만으로 실패 원인을 설명할 수는 없었다.\n복구 데이터, 보조 손실, Absolute Action 변경 모두 실제 안전 접근 성공으로 이어지지 않았다. 학습 기반 독립 접근 정책은 미채택 상태다.\n9. Reference 기반 Residual SAC 실험 (V28-K~V28-O)\n- V28-K — V27-I Reference Target 주변의 작은 보정만 출력하는 Residual SAC를 구현했다. Zero-Residual은 접근 18/24, 전체 미션 17/24를 재현했다. 학습 워커의 계획기 연결 문제가 발견돼 학습 모델은 미채택했다.\n- V28-L — 실제 Windows 자식 워커에서 Reference 연결과 Zero-Residual을 검증한 뒤 50,000 Step을 새로 학습했다. 0-Step은 기존 성능을 재현했지만 25k와 50k는 접근·전체 미션 모두 0/24였다.\n- V28-M — ARRIVAL_SETTLE에서 Residual을 차단했다. 정착 중 Target Drift는 제거됐지만 진입 이전부터 정렬에 실패해 접근은 0/24였다.\n- V28-N — 정착 Gate에 Waypoint 3 Residual 차단을 추가했다. 해당 구간의 Target 이탈은 줄었지만 다른 구간의 오차가 남아 접근은 0/24였다.\n- V28-O — 기존 접근의 정렬 실패 위치 3개에 최대 50 Step의 국소 Jacobian 보정을 시험했다. train_001, train_013, train_019 모두 안전 접근과 전체 미션에 성공했다.\nResidual SAC는 미채택했다. V28-O에서는 IK 기반 국소 정렬 보정의 물리적 가능성을 확인했다.\n10. 접근 성공률 및 관절 안전성 개선 (V29-A~V29-E)\n- V29-A — 국소 정렬 보정을 적용해 TRAIN 접근 18→21/24, 전체 미션 17→20/24로 개선했다. 새 랜덤 60개에서는 접근 33→46/60, 엄격한 HOLD 32→44/60이었다. 전체 에피소드 관절 위반이 남아 최종 채택은 보류했다.\n- V29-B — Reference 생성에 실패한 14개 위치에서 작은 대체 목표 자세를 탐색했다. 기존 Reference 46개를 보존하면서 13개를 추가했다. 안전 접근 59/60, 엄격한 HOLD 57/60, 전체 관절 무위반 HOLD는 2/60이었다.\n- V29-C — 관절 위반 55개를 분석했다. 최초 위반은 LIFT 초반 Wrist 상한 42개, HOLD 중 Elbow 하한 13개였다.\n- V29-D — 기존 Wrist Guard를 V24 첫 제어 Step부터 활성화했다. HOLD 57/60을 유지하면서 Wrist 위반은 1개로 줄었다. Elbow 위반은 53개였고, 전체 관절 무위반 HOLD는 4/60이었다.\n- V29-E — HOLD 구간에 Elbow 하한 속도 인식 보호를 추가했다. 엄격한 HOLD 57/60, 전체 관절 무위반 HOLD 56/60을 기록했다. 관절 위반은 1개가 남았다.\n접근과 관절 안전성은 개선됐지만 접촉·관통 문제를 추가로 확인해야 했다.\n11. 파지 접촉 및 전환 상태 분석 (V29-F~V29-J)\n- V29-F — Geom 28–335가 고정 손가락과 박스임을 확인했다. 60개 중 50개에서 CLOSE 이전 접촉과 실제 힘 전달이 발생했다.\n- V29-G — V18 OPEN 구간에 Shadow 기반 Pre-CLOSE Gate를 추가했다. CLOSE 이전 간섭은 50→0/60으로 줄었다. 엄격한 HOLD와 관절 무위반 HOLD는 모두 56/60이었다. 기존 성공 3개가 실패하고 기존 실패 2개가 성공해 최종 채택은 보류했다.\n- V29-H — 결과가 바뀐 5개 위치의 CLOSE 상태, 접촉력, V18→V24 전환 상태를 분석했다. Gate로 달라진 파지 상태가 후속 LIFT/HOLD에 영향을 주는 것을 확인했다.\n- V29-I — 파지 이후 손–박스 상대 자세 보정을 탐색했다. 안전 조건을 만족하는 후보를 확보하지 못해 60개 평가는 진행하지 않았다.\n- V29-J — V18 시작 전 Pregrasp 미세 보정을 시험했다. new_028의 HOLD를 복구하고 new_058의 성공을 유지했지만, 박스–바닥과 손가락–박스 겹침이 증가해 확대 평가를 중단했다.\nV29-G는 CLOSE 이전 간섭을 제거한 개발 후보로 유지했다. CLOSE 이후 깊은 겹침은 미해결 상태였다.\n12. 충돌 형상 및 접촉 물리 진단 (V29-K~V29-N)\n- V29-K — 두 위치의 A/B 궤적에서 2ms 접촉력과 박스 운동을 분석했다. 손가락 하중, 박스 회전, 바닥 겹침이 함께 발생하는 것을 확인했다.\n- V29-L — 원본 STL과 CoACD 충돌 형상을 같은 자세에서 비교했다. 원본 손가락도 박스와 약 6.131~6.944mm 교차했다. CoACD의 추가 차이는 약 0.3mm여서 충돌 형상 근사만으로 전체 겹침을 설명할 수 없었다.\n- V29-M — 실제 접촉 파라미터와 Solver 상태를 분석했다. 손가락–박스와 박스–바닥의 solref는 [0.02, 1]이었다. 깊은 겹침이 지속됐지만 Solver 반복 상한 도달은 관측되지 않았다.\n- V29-N — 손가락–박스 접촉에만 solref [0.01, 1]을 적용했다. 두 위치의 최대 손가락 겹침은 약 7.265→2.547mm, 6.458→2.606mm로 줄었고 모두 HOLD에 성공했다. 접촉력 피크와 일부 바닥 겹침이 증가해 미채택했다.\n손가락 접촉을 단단하게 만들면 겹침은 줄었지만 하중과 박스 기울어짐이 달라졌다. 미션 성공과 접촉 물리의 타당성을 함께 확인해야 하는 상태다.\n13. 추가 접촉 개선 실험\n- 그리퍼 닫힘 토크 한도를 25%와 50% 낮춘 두 모델을 시험했다. 두 위치 모두 엄격한 HOLD에 성공했지만, 접촉력과 바닥 겹침 기준을 동시에 만족하지 못했다.\n- 토크 한도 25% 감소와 접촉 시간상수 13ms를 함께 적용했다. HOLD는 유지됐지만 바닥 겹침이 약 4mm로 증가해 미채택했다.\n- 접촉 직전 구간에서 닫힘 속도를 50%·25%로 낮췄다. 두 위치 모두 HOLD에 성공했지만 일부 바닥 겹침이 증가해 미채택했다.\n- new_028의 바닥 겹침 피크를 분석한 결과, 박스 중심이 높아져도 기울기가 커지면 모서리가 바닥에 더 깊게 겹칠 수 있음을 확인했다.\n추가 실험은 기존 두 개발 위치에서 수행했다. 새로운 위치 일반화 성능은 아직 검증하지 않았다.\n14. 현재 프로젝트 상태 및 다음 작업\n현재 시스템 구성은 다음과 같다.\n- APPROACH — V27-I IK·경로 계획\n- Reference 실패 복구 — V29-B 대체 목표 탐색\n- 최종 정렬 — V28-O 국소 Jacobian 보정\n- GRASP — V18 LSTM과 V29-G Pre-CLOSE Gate\n- LIFT/HOLD — V24 SAC, 조기 Wrist Guard, HOLD Elbow Guard\n평가 항목\t결과\n고정 Pregrasp GRASP/LIFT/HOLD\t지정 평가 8/8 성공\n초기 별도 랜덤 48개 안전 미션\t28/48 성공\n개발 위치 60개 접근\t59/60 성공\nV29-E 엄격한 HOLD\t57/60 성공\nV29-E 전체 관절 무위반 HOLD\t56/60 성공\nV29-G 엄격한 HOLD\t56/60 성공\nV29-G 전체 관절 무위반 HOLD\t56/60 성공\nV29-G CLOSE 이전 비의도 접촉\t0/60\n학습 기반 APPROACH\t검증한 BC·SAC 후보 모두 미채택\nCLOSE 이후 깊은 형상 겹침\t미해결",
            "title": "무작위 위치 접근 및 파지 개발 기록",
            "language": "text"
          }
        ]
      }
    ],
    "count": 35
  }
};
