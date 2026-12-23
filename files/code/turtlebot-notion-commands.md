# TurtleBot 설치·주행 명령

자료 출처는 이 프로젝트의 「터틀봇」 연구 노트입니다. 파일에는 기록에 남은 명령, 출력 예시와 코드가 원문 순서대로 들어 있습니다.

여러 환경의 예시가 섞여 있으므로 웹페이지의 설치·실행 순서에 따라 필요한 명령을 고르세요. 개인 경로와 장비 식별값은 예시로 바꿨습니다.

## ROS 2 도구와 작업 공간

### 원문 블록 1

~~~~text
sudo apt update
~~~~

### 원문 블록 2

~~~~text
sudo apt install -y ros-humble-gazebo-*
~~~~

### 원문 블록 3

~~~~text
gazebo --version
~~~~

### 원문 블록 4

~~~~text
Gazebo multi-robot simulator, version 11.10.2
~~~~

### 원문 블록 5

~~~~text
sudo apt install -y ros-humble-cartographer
~~~~

### 원문 블록 6

~~~~text
sudo apt install -y ros-humble-cartographer-ros
~~~~

### 원문 블록 7

~~~~text
sudo apt install -y ros-humble-navigation2
~~~~

### 원문 블록 8

~~~~text
sudo apt install -y ros-humble-nav2-bringup
~~~~

### 원문 블록 9

~~~~text
sudo apt install -y python3-colcon-common-extensions git
~~~~

### 원문 블록 10

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 11

~~~~text
echo $ROS_DISTRO
~~~~

### 원문 블록 12

~~~~text
humble
~~~~

### 원문 블록 13

~~~~text
mkdir -p ~/turtlebot3_ws/src
~~~~

### 원문 블록 14

~~~~text
cd ~/turtlebot3_ws/src
~~~~

### 원문 블록 15

~~~~text
pwd
~~~~

### 원문 블록 16

~~~~text
/home/<USER>/turtlebot3_ws/src
~~~~

### 원문 블록 17

~~~~text
git clone -b humble https://github.com/ROBOTIS-GIT/DynamixelSDK.git
~~~~

### 원문 블록 18

~~~~text
git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3_msgs.git
~~~~

### 원문 블록 19

~~~~text
git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3.git
~~~~

### 원문 블록 20

~~~~text
git clone -b humble https://github.com/ROBOTIS-GIT/turtlebot3_simulations.git
~~~~

### 원문 블록 21

~~~~text
ls
~~~~

### 원문 블록 22

~~~~text
DynamixelSDK 
turtlebot3  
turtlebot3_msgs  
turtlebot3_simulations
~~~~

### 원문 블록 23

~~~~text
cd ~/turtlebot3_ws
~~~~

### 원문 블록 24

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 25

~~~~text
colcon build --symlink-install
~~~~

### 원문 블록 26

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 27

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 28

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 29

~~~~text
export ROS_DOMAIN_ID=30
~~~~

## Gazebo 실행과 키보드 조종

### 원문 블록 30

~~~~text
ros2 launch turtlebot3_gazebo empty_world.launch.py
~~~~

### 원문 블록 31

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 32

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 33

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 34

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 35

~~~~text
ros2 run turtlebot3_teleop
~~~~

### 원문 블록 36

~~~~text
teleop_keyboard
~~~~

## Cartographer 지도 작성

### 원문 블록 37

~~~~text
cd ~/turtlebot3_ws
~~~~

### 원문 블록 38

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 39

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 40

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 41

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 42

~~~~text
ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py
~~~~

### 원문 블록 43

~~~~text
cd ~/turtlebot3_ws
~~~~

### 원문 블록 44

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 45

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 46

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 47

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 48

~~~~text
ros2 launch turtlebot3_cartographer cartographer.launch.py use_sim_time:=True
~~~~

### 원문 블록 49

~~~~text
cd ~/turtlebot3_ws
~~~~

### 원문 블록 50

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 51

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

## 지도 파일 저장과 확인

### 원문 블록 52

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 53

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 54

~~~~text
ros2 run turtlebot3_teleop teleop_keyboard
~~~~

### 원문 블록 55

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 56

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 57

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 58

~~~~text
ros2 run nav2_map_server map_saver_cli -f ~/map --ros-args -p save_map_timeout:=10.0
~~~~

### 원문 블록 59

~~~~text
ls -lh ~/map.pgm ~/map.yaml
~~~~

### 원문 블록 60

~~~~text
-rw-r--r-- 1 <USER> <GROUP> 16K Oct 28 11:04 /home/<USER>/map.pgm
-rw-r--r-- 1 <USER> <GROUP> 121 Oct 28 11:04 /home/<USER>/map.yaml
~~~~

## Navigation2 실행

### 원문 블록 61

~~~~text
cd ~/turtlebot3_ws
~~~~

### 원문 블록 62

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 63

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 64

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 65

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 66

~~~~text
ros2 launch turtlebot3_gazebo turtlebot3_world.launch.py
~~~~

### 원문 블록 67

~~~~text
source /opt/ros/humble/setup.bash
~~~~

### 원문 블록 68

~~~~text
source ~/turtlebot3_ws/install/setup.bash
~~~~

### 원문 블록 69

~~~~text
export TURTLEBOT3_MODEL=burger
~~~~

### 원문 블록 70

~~~~text
export ROS_DOMAIN_ID=30
~~~~

### 원문 블록 71

~~~~text
ros2 launch turtlebot3_navigation2 navigation2.launch.py use_sim_time:=True map:=$HOME/map.yaml
~~~~

## Raspberry Pi 실기기 연결

### 원문 블록 75

~~~~text
sudo apt install -y git python3-argcomplete python3-colcon-common-extensions libboost-system-dev build-essential libudev-dev
~~~~

### 원문 블록 76

~~~~text
sudo apt install -y git python3-argcomplete python3-colcon-common-extensions libboost-system-dev build-essential libudev-dev
~~~~

### 원문 블록 77

~~~~text
sudo apt install -y ros-humble-hls-lfcd-lds-driver ros-humble-turtlebot3-msgs ros-humble-dynamixel-sdk ros-humble-xacro
~~~~

### 원문 블록 78

~~~~text
sudo cp -n /etc/netplan/50-cloud-init.yaml /etc/netplan/50-cloud-init.yaml.bak
sudo nano /etc/netplan/50-cloud-init.yaml
~~~~

### 원문 블록 79

~~~~text
ssh <ROBOT_USER>@<ROBOT_IP>
~~~~

### 원문 블록 80

~~~~text
source /opt/ros/humble/setup.bash
export TURTLEBOT3_MODEL=burger
export LDS_MODEL=LDS-01
export ROS_DOMAIN_ID=30
export ROS_LOCALHOST_ONLY=0
~~~~

### 원문 블록 81

~~~~text
ros2 pkg prefix turtlebot3_bringup
~~~~

### 원문 블록 82

~~~~text
ros2 launch turtlebot3_bringup robot.launch.py
~~~~

## PC의 WSL과 ROS 토픽 점검

### 원문 블록 83

~~~~text
wsl -l -v
~~~~

### 원문 블록 84

~~~~text
source /opt/ros/humble/setup.bash
export TURTLEBOT3_MODEL=burger
export ROS_DOMAIN_ID=30
export ROS_LOCALHOST_ONLY=0
~~~~

### 원문 블록 85

~~~~text
ping -c 4 <ROBOT_IP>
ros2 daemon stop
ros2 topic list
~~~~

### 원문 블록 86

~~~~text
wsl --version
~~~~

### 원문 블록 87

~~~~text
Get-ComputerInfo | Select-Object WindowsProductName, OsVersion, OsBuildNumber
~~~~

### 원문 블록 88

~~~~text
notepad "$env:USERPROFILE\.wslconfig"
~~~~

### 원문 블록 89

~~~~text
[wsl2]
networkingMode=mirrored
~~~~

### 원문 블록 90

~~~~text
ssh <ROBOT_USER>@<ROBOT_IP>
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=30
export ROS_LOCALHOST_ONLY=0
ros2 topic list
~~~~
