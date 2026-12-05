---
sidebar_position: 3
title: Interactive Desktop Clock
description: An Arduino Nano and ESP32 desktop clock with sensor monitoring, OLED animations, and a local Wi-Fi dashboard.
---

# Interactive Desktop Clock

A desktop clock that combines an Arduino Nano, an ESP32, two displays, environmental sensors, and a local Wi-Fi dashboard. The Nano reads the sensors and controls the LCD and OLED. The ESP32 receives the Nano's data over UART, hosts a dashboard, and relays display commands back to the Nano.

The LCD continuously shows the date and time. The OLED cycles through animations, displays temperature and humidity when movement is detected, and turns off after five minutes without movement. The dashboard shows live readings and recent graphs, and lets a phone or computer on the same Wi-Fi network control the OLED.

## What's new

The first version used a single Nano. The current build adds an ESP32 as a Wi-Fi and dashboard bridge. Sensor readings and display behavior remain on the Nano, so the clock's core functions continue if the ESP32 is disconnected. The ESP32 keeps a short sensor history in RAM and serves the dashboard over the local network.

## Features

- DS1302 real-time clock and 16×2 LCD for date and time.
- DHT11 temperature and humidity readings.
- HC-SR04 distance sensing and movement detection based on changes in distance.
- 128×64 SSD1306 OLED with Eyes, Looking eyes, Heart, Ball, Stars, Big clock, and Auto modes.
- Temperature and humidity view triggered by movement, plus manual display controls.
- OLED standby after five minutes without movement; the LCD and Nano remain active.
- Optional animation lock to keep the selected animation on screen and suppress movement-triggered readings.
- ESP32 Wi-Fi dashboard with live readings, OLED controls, and 20-minute temperature and humidity graphs.
- Access by local IP address or, where supported, `http://clock.local`.

## Architecture

```text
DS1302 RTC ─┐
DHT11 ──────┤
HC-SR04 ────┼──> Arduino Nano ── UART 9600 ──> ESP32 ── Wi-Fi ──> Browser
16×2 LCD <──┤       │                            │
SSD1306 <───┘       └──── sensor JSON ──────────>│
                      <──── display commands ────┘
```

The Nano is the clock controller: it reads the RTC and sensors, updates both displays, detects movement, and sends a JSON status line to the ESP32 every 2.5 seconds. The ESP32 parses those lines, retains recent readings in RAM, serves the dashboard, and forwards dashboard commands to the Nano. The dashboard polls live values every 2 seconds and graph history every 10 seconds.

## Hardware

### Parts

| Qty | Component | Notes |
| --- | --- | --- |
| 1 | Arduino Nano (ATmega328P) | Some clones require the Old Bootloader setting. |
| 1 | ESP32-WROOM-32 development board | Dashboard and Wi-Fi bridge. |
| 1 | DS1302 RTC module | A backup coin cell is recommended. |
| 1 | 16×2 HD44780 LCD | Parallel 4-bit mode. |
| 1 | SSD1306 OLED, 128×64 | I²C, address `0x3C`. |
| 1 | DHT11 module | Basic environmental readings; a `-2.0°C` software offset is used. |
| 1 | HC-SR04 ultrasonic sensor | 5 V device. |
| 1 each | 1 kΩ and 2 kΩ resistors | Nano TX voltage divider for ESP32 RX. |
| — | Wires, perfboard, frame hardware | As required by the assembly. |
| 1 | 5 V USB supply, 1 A or higher | See [Power](#power). |

## Hardware mapping

### Arduino Nano pin mapping

| Module | Signal | Nano pin |
| --- | --- | --- |
| DS1302 | DAT | D6 |
| DS1302 | CLK | D7 |
| DS1302 | RST / CE | D8 |
| LCD | RS, E | D12, D11 |
| LCD | D4, D5, D6, D7 | D5, D4, D3, D2 |
| DHT11 | Data | D13 |
| SSD1306 OLED | SDA, SCL | A4, A5 |
| HC-SR04 | TRIG, ECHO | D9, D10 |
| UART to ESP32 | Nano TX, RX | D1, D0 |

The LCD wiring order corresponds to `LiquidCrystal lcd(12, 11, 5, 4, 3, 2)`. All modules share ground.

### Nano–ESP32 UART wiring

The serial link uses UART at **9600 baud, 8N1**. Cross the transmit and receive lines as shown:

| Signal | Nano | ESP32 | Connection |
| --- | --- | --- | --- |
| Nano data to ESP32 | D1 (TX) | GPIO16 (RX2) | Through the divider below. |
| ESP32 commands to Nano | D0 (RX) | GPIO17 (TX2) | Direct connection. |
| Ground | GND | GND | Common ground is required. |

```text
Nano D1 (TX) ──[1 kΩ]──┬──> ESP32 GPIO16 (RX2)
                        |
                      [2 kΩ]
                        |
                       GND
```

The divider reduces the Nano's 5 V TX signal to about 3.3 V for the ESP32 input. Nano pins D0 and D1 are also used for USB programming: disconnect the ESP32 UART connections while uploading to the Nano, then reconnect them.

### Power

Do not power the ESP32 from the Nano's 5 V pin under Wi-Fi load. A shared regulated 5 V supply rated for at least 1 A can feed both boards in parallel, with a common ground. Use only one 5 V source on the rail at a time. The UART divider resistors are signal components, not power-line resistors.

## Photos

### Dashboard

The local dashboard shows clock and sensor values, OLED state, animation controls, and recent temperature and humidity graphs.

<img src="/img/projects/interactive-clock/web-dashboard.png" alt="Wi-Fi dashboard with live clock, sensor readings, OLED controls, and temperature and humidity graphs" width="900" />

### Assembled clock — front

The front view shows the LCD, ultrasonic sensor, OLED, and the Nano mounted on the prototyping board.

<img src="/img/projects/interactive-clock/assembled-clock-front.jpeg" alt="Front view of the assembled clock with LCD, HC-SR04, OLED, and Arduino Nano" width="900" />

### Electronics and frame — rear view

This view shows the metal frame, wiring, and mounted electronics from behind.

<img src="/img/projects/interactive-clock/rear-electronics.png" alt="Rear view of the desktop clock showing its metal frame, wiring, and electronics" width="700" />

### Earlier build photos

These photos document earlier assembly views retained from the previous project documentation.

<details>
  <summary>Show earlier assembly photos</summary>

#### Front view

<img src="/img/projects/interactive-clock/front-view.png" alt="Earlier front view of the clock assembly" width="800" />

#### Electronics layout

<img src="/img/projects/interactive-clock/top-view.png" alt="Earlier view of the electronics layout" width="800" />

#### Hand-wired connections

<img src="/img/projects/interactive-clock/wiring-view.png" alt="Earlier underside view of the prototyping board and soldered connections" width="800" />

</details>

## Behavior and OLED modes

In normal mode, the OLED shows its selected animation. A change of at least 5 cm between valid HC-SR04 readings triggers the temperature and humidity view for 10 seconds. Another detected change restarts that timer. After five minutes without movement the OLED is switched off; the Nano, LCD, and distance polling continue. Movement wakes the OLED and shows the sensor screen.

The animation lock disables movement-triggered temperature screens and prevents OLED standby. The dashboard's **Show temperature** command still displays readings for 10 seconds while locked. Unlocking restarts the normal inactivity timer. **Wake OLED** wakes the screen as a motion event.

| Mode | Description |
| --- | --- |
| Eyes | Blinking animated face. |
| Looking eyes | Animated eyes that look left and right. |
| Heart | Pulsing heart. |
| Ball | Ball bouncing inside a frame. |
| Stars | Scrolling star field. |
| Big clock | Large time with blinking colon and date. |
| Auto | Cycles through modes 0–5 every 20 seconds. |

The OLED animations run at about 10 frames per second. The sensor interaction responds to distance changes, not all forms of motion; movement parallel to the sensor at a similar distance may not trigger it.

## Wi-Fi dashboard

The ESP32 hosts the dashboard and API on the local network. Use a phone or computer connected to the same Wi-Fi network as the ESP32. The serial monitor prints the IP address at startup. Use `http://` and prefer the IP address if `clock.local` does not resolve on the device.

Dashboard contents:

- Live time, date, temperature, humidity, distance, and OLED state.
- Controls to choose an animation, toggle the animation lock, show temperature, and wake the OLED.
- Temperature and humidity charts with up to 120 points, sampled every 10 seconds (about 20 minutes).
- An update age indicator and a no-data message if the Nano is not reporting.

| Method | Path | Action |
| --- | --- | --- |
| GET | `/` | Dashboard page. |
| GET | `/data` | Latest Nano data and its age. |
| GET | `/history` | Temperature and humidity history arrays. |
| GET | `/wake` | Wake the OLED. |
| GET | `/temp` | Show the temperature screen. |
| GET | `/anim?m=<0-6>` | Choose an animation; invalid values return HTTP 400. |
| GET | `/lock?v=<0\|1>` | Turn animation lock off or on. |

The API has no authentication. Keep it on a trusted home network and do not expose it directly to the internet. Graph history is held in ESP32 RAM and is lost when the board restarts. After a control click, the dashboard briefly ignores incoming state updates to avoid reverting the displayed control before the Nano reports the new state.

## Firmware and setup

The firmware sketches are in the project repository:

```text
firmware/
  nano/nano.ino      # Sensors, LCD, OLED, animations, and UART
  esp32/esp32.ino    # Wi-Fi, dashboard, web server, and UART bridge
```

Use Arduino IDE 2.x. Install the ESP32 Arduino core for the ESP32 board.

| Board | IDE selection |
| --- | --- |
| Nano | Arduino Nano; try ATmega328P (Old Bootloader) for clones that need it. |
| ESP32 | ESP32 Dev Module from the ESP32 board submenu. |

Nano libraries: Adafruit GFX, Adafruit SSD1306, DHT sensor library by Adafruit, Adafruit Unified Sensor, Rtc by Makuna, LiquidCrystal, and Wire. The ESP32 uses WiFi, WebServer, and ESPmDNS from its Arduino core.

### Upload sequence

1. Disconnect the ESP32 and remove its UART wires from Nano pins D0 and D1.
2. Select the Nano board, processor option, and COM port, then upload `nano.ino`.
3. If setting the RTC, temporarily enable the `Rtc.SetDateTime(...)` initialization in `setup()`, upload once, then disable it and upload again. Leaving it enabled resets the time on each startup.
4. Set `WIFI_SSID` and `WIFI_PASS` in `esp32.ino`. Do not commit a real Wi-Fi password to a public repository.
5. Upload `esp32.ino` to an ESP32 Dev Module. Open the serial monitor at 115200 baud.
6. Reconnect UART wiring and restart the ESP32. Read the dashboard IP from the serial output.

## Data link

The Nano sends one JSON line every 2.5 seconds. Fields include temperature (`t`), humidity (`h`), time, date, last valid distance (`d`), OLED sleep state, animation mode, and lock state. Failed DHT readings are represented as `null`; distance is `-1` if no valid reading has been recorded.

The ESP32 sends newline-terminated commands back to the Nano:

| Command | Effect |
| --- | --- |
| `W` | Wake the OLED. |
| `A<n>` | Select animation 0–6 and wake the OLED. |
| `L0` / `L1` | Disable / enable animation lock. |
| `T` | Show the temperature screen for 10 seconds. |

## Implementation notes and limitations

The Nano has 2 KB of RAM; the OLED framebuffer uses about 1 KB. The firmware keeps memory use under control by storing constant strings in flash, keeping animation arrays small, and initializing the OLED early. The LCD reports `OLED ERROR!` and available RAM if OLED initialization fails. Avoid dynamic `String` use and large global arrays when extending the sketch.

Other practical limits:

- The DHT11 is slow and relatively coarse (around 1°C resolution, approximately ±2°C accuracy). The `-2.0°C` offset is installation-specific.
- Sensor history exists only in ESP32 RAM; there is no persistence after reboot.
- The dashboard/API has no authentication.
- The Nano uses D0/D1 for both the ESP32 serial link and USB upload; disconnect the link to program it.
- The open frame leaves wiring and electronics exposed.

## Further improvements

- Synchronize the RTC from NTP through the ESP32.
- Store sensor history in flash or publish it to MQTT/Home Assistant.
- Replace the DHT11 with a DHT22 or BME280.
- Add authentication to the web API.
- Consider an ESP32-only design to remove the Nano programming-pin conflict.
- Add more animations using compact bitmap frames in program memory.

## Credits

Personal learning project. Third-party libraries remain the property of their respective authors, including Adafruit, Makuna, and Espressif.
