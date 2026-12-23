# SO-101·OMX 실기기 명령

자료 출처는 이 프로젝트의 「로봇팔 최종 정리」 연구 노트입니다. 파일에는 기록에 남은 명령, 출력 예시와 코드가 원문 순서대로 들어 있습니다.

여러 환경의 예시가 섞여 있으므로 웹페이지의 설치·실행 순서에 따라 필요한 명령을 고르세요. 개인 경로와 장비 식별값은 예시로 바꿨습니다.

## SO-101 포트와 원격조종

### 원문 블록 1

~~~~text
pip install evdev
~~~~

### 원문 블록 2

~~~~text
conda activate lerobot
lerobot-find-port
~~~~

### 원문 블록 3

~~~~text
lerobot-teleoperate --robot.type=so101_follower --robot.port=COM3 --robot.id=my_follower --teleop.type=so101_leader --teleop.port=COM5 --teleop.id=my_leader
~~~~

### 원문 블록 4

~~~~text
(lerobot) C:\Users\<USER>
INFO 2026-10-28 10:56:48 eoperate.py:255 {'display_compressed_images': False,
 'display_data': False,
 'display_ip': None,
 'display_mode': 'rerun',
 'display_port': None,
 'fps': 60,
 'robot': {'calibration_dir': None,
           'cameras': {},
           'disable_torque_on_disconnect': True,
           'id': 'my_follower',
           'max_relative_target': None,
           'num_read_retries': 2,
           'port': 'COM3',
           'position_d_coefficient': 32,
           'position_i_coefficient': 0,
           'position_p_coefficient': 16,
           'use_degrees': True},
 'teleop': {'calibration_dir': None,
            'id': 'my_leader',
            'num_read_retries': 2,
            'port': 'COM5',
            'use_degrees': True},
 'teleop_time_s': None}
Traceback (most recent call last):
  File "<frozen runpy>", line 198, in _run_module_as_main
  File "<frozen runpy>", line 88, in _run_code
  File "C:\anaconda3\envs\lerobot\Scripts\lerobot-teleoperate.exe\__main__.py", line 5, in <module>
  File "C:\Users\<USER>\lerobot\src\lerobot\scripts\lerobot_teleoperate.py", line 297, in main
    teleoperate()
  File "C:\Users\<USER>\lerobot\src\lerobot\configs\parser.py", line 436, in wrapper_inner
    response = fn(cfg, *args, **kwargs)
               ^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\<USER>\lerobot\src\lerobot\scripts\lerobot_teleoperate.py", line 270, in teleoperate
    teleop.connect()
  File "C:\Users\<USER>\lerobot\src\lerobot\utils\decorators.py", line 39, in wrapper
    return func(self, *args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\<USER>\lerobot\src\lerobot\teleoperators\so_leader\so_leader.py", line 70, in connect
    self.bus.connect()
  File "C:\Users\<USER>\lerobot\src\lerobot\utils\decorators.py", line 39, in wrapper
    return func(self, *args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\motors_bus.py", line 526, in connect
    self._connect(handshake)
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\motors_bus.py", line 535, in _connect
    self._handshake()
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\feetech\feetech.py", line 156, in _handshake
    self._assert_motors_exist()
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\motors_bus.py", line 502, in _assert_motors_exist
    raise RuntimeError("\n".join(error_lines))
RuntimeError: FeetechMotorsBus motor check failed on port 'COM5':

Missing motor IDs:
  - 1 (expected model: 777)
  - 2 (expected model: 777)
  - 3 (expected model: 777)
  - 4 (expected model: 777)
  - 5 (expected model: 777)
  - 6 (expected model: 777)

Full expected motor list (id: model_number):
{1: 777, 2: 777, 3: 777, 4: 777, 5: 777, 6: 777}

Full found motor list (id: model_number):
{}
~~~~

### 원문 블록 5

~~~~text
lerobot-teleoperate --robot.type=so101_follower --robot.port=COM3 --robot.id=my_follower --teleop.type=so101_leader --teleop.port=COM5 --teleop.id=my_leader --display_data=true
~~~~

## LeLab 및 포트 오류 예시

### 원문 블록 6

~~~~text
conda install -c conda-forge uv
uv tool install git+https://github.com/huggingface/leLab.git && lelab
uv tool update-shell
lelab
~~~~

### 원문 블록 7

~~~~text
(lerobot) C:\Users\<USER>
Finding all available ports for the MotorsBus.
Ports before disconnecting: ['COM3', 'COM5']
Remove the USB cable from your MotorsBus and press Enter when done.

Traceback (most recent call last):
  File "<frozen runpy>", line 198, in _run_module_as_main
  File "<frozen runpy>", line 88, in _run_code
  File "C:\anaconda3\envs\lerobot\Scripts\lerobot-find-port.exe\__main__.py", line 5, in <module>
  File "C:\Users\<USER>\lerobot\src\lerobot\scripts\lerobot_find_port.py", line 68, in main
    find_port()
  File "C:\Users\<USER>\lerobot\src\lerobot\scripts\lerobot_find_port.py", line 62, in find_port
    raise OSError(f"Could not detect the port. No difference was found ({ports_diff}).")
OSError: Could not detect the port. No difference was found ([]).

(lerobot) C:\Users\<USER>
INFO 2026-11-11 10:56:04 eoperate.py:255 {'display_compressed_images': False,
 'display_data': False,
 'display_ip': None,
 'display_mode': 'rerun',
 'display_port': None,
 'fps': 60,
 'robot': {'calibration_dir': None,
           'cameras': {},
           'disable_torque_on_disconnect': True,
           'id': 'my_follower',
           'max_relative_target': None,
           'num_read_retries': 2,
           'port': 'COM3',
           'position_d_coefficient': 32,
           'position_i_coefficient': 0,
           'position_p_coefficient': 16,
           'use_degrees': True},
 'teleop': {'calibration_dir': None,
            'id': 'my_leader',
            'num_read_retries': 2,
            'port': 'COM5',
            'use_degrees': True},
 'teleop_time_s': None}
Traceback (most recent call last):
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\motors_bus.py", line 532, in _connect
    if not self.port_handler.openPort():
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\scservo_sdk\port_handler.py", line 25, in openPort
    return self.setBaudRate(self.baudrate)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\scservo_sdk\port_handler.py", line 49, in setBaudRate
    return self.setupPort(baud)
           ^^^^^^^^^^^^^^^^^^^^
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\scservo_sdk\port_handler.py", line 95, in setupPort
    self.ser = serial.Serial(
               ^^^^^^^^^^^^^^
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\serial\serialwin32.py", line 33, in __init__
    super(Serial, self).__init__(*args, **kwargs)
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\serial\serialutil.py", line 244, in __init__
    self.open()
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\serial\serialwin32.py", line 80, in open
    self._reconfigure_port()
  File "C:\anaconda3\envs\lerobot\Lib\site-packages\serial\serialwin32.py", line 222, in _reconfigure_port
    raise SerialException(
serial.serialutil.SerialException: Cannot configure port, something went wrong. Original message: PermissionError(13, '시스템에 부착된 장치가 작동하지 않습니다.', None, 31)

The above exception was the direct cause of the following exception:

Traceback (most recent call last):
  File "<frozen runpy>", line 198, in _run_module_as_main
  File "<frozen runpy>", line 88, in _run_code
  File "C:\anaconda3\envs\lerobot\Scripts\lerobot-teleoperate.exe\__main__.py", line 5, in <module>
  File "C:\Users\<USER>\lerobot\src\lerobot\scripts\lerobot_teleoperate.py", line 297, in main
    teleoperate()
  File "C:\Users\<USER>\lerobot\src\lerobot\configs\parser.py", line 436, in wrapper_inner
    response = fn(cfg, *args, **kwargs)
               ^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\<USER>\lerobot\src\lerobot\scripts\lerobot_teleoperate.py", line 270, in teleoperate
    teleop.connect()
  File "C:\Users\<USER>\lerobot\src\lerobot\utils\decorators.py", line 39, in wrapper
    return func(self, *args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\<USER>\lerobot\src\lerobot\teleoperators\so_leader\so_leader.py", line 70, in connect
    self.bus.connect()
  File "C:\Users\<USER>\lerobot\src\lerobot\utils\decorators.py", line 39, in wrapper
    return func(self, *args, **kwargs)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\motors_bus.py", line 526, in connect
    self._connect(handshake)
  File "C:\Users\<USER>\lerobot\src\lerobot\motors\motors_bus.py", line 537, in _connect
    raise ConnectionError(
ConnectionError:
Could not connect on port 'COM5'. Make sure you are using the correct port.
Try running `lerobot-find-port`
~~~~

## OMX와 WSL 장치 연결

### 원문 블록 8

~~~~text
pip install lerobot[dynamixel]
lerobot-setup-motors --robot.type=omx_follower --robot.port=COM7
~~~~

### 원문 블록 9

~~~~text
winget install --interactive --exact dorssel.usbipd-win

usbipd list

usbipd bind --busid 5-2
usbipd bind --busid 5-3
usbipd attach --wsl --busid 5-2
usbipd attach --wsl --busid 5-3
~~~~

### 원문 블록 10

~~~~text
usb-ROBOTIS_OpenRB-150_<DEVICE_SERIAL>-if00
usb-ROBOTIS_OpenRB-150_<DEVICE_SERIAL>-if00
~~~~

### 원문 블록 11

~~~~text
cd $HOME
git clone https://github.com/ROBOTIS-GIT/open_manipulator
~~~~

### 원문 블록 12

~~~~text
cd $HOME/open_manipulator/docker
./container.sh start
~~~~

### 원문 블록 13

~~~~text
ls -al /dev/serial/by-id/
~~~~
