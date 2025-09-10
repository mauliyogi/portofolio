---
id: fixed-wing
title: Fixed-Wing UAV for Aerial Mapping
tag: Hardware
status: Shipped
stack: [UAV, Assembly, Tuning]
summary: Long-endurance mapping platform with stable telemetry and professional payload support.
details: "~50 min flight (30% reserve), ~250 ha/flight, 35 km mission range, up to 12 km telemetry in flat terrain."
cover: /covers/fixed-wing.svg
---

# Fixed-Wing UAV for Aerial Mapping

![Cover placeholder – Fixed-wing UAV in flight](/images/fixedwing-cover.jpg)

This project is a **fixed-wing UAV** designed to bring endurance and efficiency into aerial mapping workflows. It can fly for close to an hour, carry professional cameras, and provide stable telemetry links over long distances. The result is a platform capable of covering hundreds of hectares per flight, something multirotor drones struggle to achieve.

---

## Why a Fixed-Wing?

![Placeholder – Comparison diagram of fixed-wing vs multirotor coverage](/images/fixedwing-vs-multirotor.png)

Multirotor drones are flexible and easy to fly, but their endurance limits them. A half-hour flight often covers only a small survey block, forcing operators to land, swap batteries, and repeat the process multiple times. For projects like **palm oil plantation mapping**, this is inefficient.  

Fixed-wing aircraft, on the other hand, are built for range and efficiency. With a streamlined airframe and steady cruise speed, they can cover large areas in fewer flights, maintain straighter mapping lines, and reduce overall mission time. This project was an attempt to capture those advantages in a platform tuned for real survey operations.

---

## Performance

![Placeholder – Specs infographic in 2:1 format](/images/fixedwing-specs.png)

The UAV consistently delivers the following capabilities:

- **Flight endurance:** ~50 minutes with a 30% battery reserve kept for safety margins.  
- **Coverage per mission:** ~250 hectares with standard frontlap and sidelap settings.  
- **Cruise speed:** ~12 m/s, optimized for steady mapping and consistent image overlap.  
- **Mission range:** 35 km depending on payload and conditions.  
- **Telemetry:** Stable up to 12 km in flat terrain for live monitoring and control.  
- **Payload capacity:** 3 kg, tested with a **Sony A5100 + 16mm lens** as reference.  

These numbers allow the UAV to replace several multirotor sorties with a single flight, lowering operational cost and complexity.

---

## Payload and Data

![Placeholder – Sony A5100 payload mounted on UAV](/images/fixedwing-payload.jpg)

The payload bay was designed to fit mapping cameras without compromising balance. The reference payload—**Sony A5100 with a 16mm lens**—provides high-resolution imagery suitable for orthophotos, 3D reconstructions, and vegetation analysis.  

The mount includes vibration reduction to ensure sharp captures. Data collected integrates smoothly with common photogrammetry software, making the UAV practical in real production environments.

---

## Applications

![Placeholder – UAV mapping a palm oil plantation](/images/fixedwing-plantation.jpg)

The platform has been tested in **agriculture and surveying**, with strong results in large plantations. Palm oil estates are a prime example: they require repeated, large-area mapping to monitor crop health and land management. A single flight can cover a plantation block that would otherwise need multiple multirotor missions.  

Beyond agriculture, the UAV is also suited for environmental monitoring, forestry surveys, and infrastructure projects where endurance and area coverage are critical.

---

## Development Notes

![Placeholder – Field test photo of UAV landing on dirt road](/images/fixedwing-fieldtest.jpg)

Building this UAV was a process of balancing trade-offs:  

- **Endurance vs. weight:** Achieving long flight times meant optimizing every component while still supporting a 3 kg payload.  
- **Telemetry stability:** Maintaining a clean link at long ranges required tuning antennas and ensuring the aircraft stayed within safe communication corridors.  
- **Field recovery:** The aircraft was reinforced for belly landings, since survey sites often lack runways. This avoided the need for additional ground equipment without compromising the payload.  

Each design choice was tested and refined in flight trials until the aircraft delivered consistent, reliable performance.

---

## Looking Ahead

![Placeholder – Concept illustration of UAV VTOL upgrade](/images/fixedwing-vtol-concept.png)

While the current version is a conventional fixed-wing, the next planned upgrade is a **VTOL configuration**. Adding vertical take-off and landing would eliminate the need for hand-launch or catapult systems and make recovery easier in tight or uneven terrain. This would broaden the UAV’s usability in field conditions without sacrificing the endurance that makes it valuable.

---

## Closing

This fixed-wing UAV demonstrates how endurance, telemetry, and payload integration can be combined in a practical mapping platform. With ~50 minutes of safe flight time, the ability to cover 250 hectares per sortie, and support for professional cameras, it offers a clear advantage in large-scale agricultural and survey work. Future VTOL development will push it further, but even now it provides a solid step forward in efficient aerial mapping.
