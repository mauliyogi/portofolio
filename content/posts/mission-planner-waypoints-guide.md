---
id: "fixedwing-story"
title: "Behind the Build: Fixed-Wing UAV for Aerial Mapping"
date: "2025-02-22"
tags: ["UAV", "Mapping", "Projects"]
excerpt: "How I built a long-endurance fixed-wing UAV to cover 250 hectares per flight for agriculture and surveying."
---

# Behind the Build: Fixed-Wing UAV for Aerial Mapping

Multirotor drones are everywhere in mapping, but their biggest weakness is endurance. A half-hour flight can only cover a small block before the operator has to land, swap batteries, and start again. For **large plantations or survey sites**, that process becomes inefficient fast.  

I wanted to see if I could build something that stretched endurance and efficiency further—a **fixed-wing UAV** tuned for mapping. The result was a platform that can fly for nearly an hour, carry a professional camera, and maintain stable telemetry over long distances.

---

## Why a Fixed-Wing?

The starting point was simple: endurance. Fixed-wing aircraft glide efficiently, meaning more time in the air with less energy. For mapping projects, that translates directly into coverage.  

A typical multirotor might handle 30 hectares in one flight. This UAV can cover around **250 hectares in a single sortie**, with consistent overlaps and sharp imagery. For agriculture, especially palm oil plantations, that difference is huge—what once took a full day of flights can be condensed into a few missions.

---

## Performance Targets

The aircraft was tuned to hit a few core numbers:  

- **Flight time:** ~50 minutes with 30% reserve for safety.  
- **Coverage:** ~250 hectares per flight under survey settings.  
- **Cruise speed:** ~12 m/s for stable mapping lines.  
- **Mission range:** Up to 35 km.  
- **Telemetry:** Reliable to 12 km in flat terrain.  
- **Payload:** 3–5 kg, tested with a **Sony A5100 + 16mm lens**.  

These became the benchmarks to judge every design choice. If a change compromised endurance, payload stability, or telemetry, it didn’t make the cut.

---

## Challenges Along the Way

Like any project, this one wasn’t without obstacles.  

**Balancing weight vs. endurance** was constant. Adding payload support meant reinforcement, but reinforcement meant more mass. Every gram counted.  

**Telemetry reliability** was another hurdle. Long missions are only useful if the operator can monitor them in real time. That meant tuning antenna placement, link protocols, and field testing until communication stayed solid at range.  

Finally, **field recovery** had to be practical. Runways aren’t an option in plantations or survey sites, so the UAV needed to survive belly landings on rough ground. Reinforcing the structure without compromising aerodynamics took iteration and testing.

---

## Real-World Use

The UAV’s sweet spot is in **agriculture and surveying**. In palm oil plantations, operators need frequent aerial data to monitor crop health and plan management. With this aircraft, one flight can cover an entire plantation block, reducing the workload dramatically compared to multirotors.  

The imagery captured with the **Sony A5100 payload** has proven sharp and reliable for orthophotos, 3D reconstructions, and vegetation indices. For operators, that means the data pipeline stays simple—collect, stitch, analyze.

---

## Lessons Learned

A few takeaways stood out from the build:  

- **Design is compromise.** Every improvement in payload support or durability had to be weighed against flight time.  
- **Telemetry is as important as airframe.** A long-range aircraft without stable communication is just a glider.  
- **Field conditions matter.** It’s easy to design for perfect launches and landings, but real-world operations require ruggedness.  

These lessons shaped the platform into something practical, not just experimental.

---

## Looking Ahead

The current aircraft works well as a conventional fixed-wing, but the next frontier is **VTOL (Vertical Take-Off and Landing)**. With VTOL, the UAV could launch and recover in tight spaces without catapults or hand-throws, expanding its usability without sacrificing endurance. It’s a natural evolution for this platform.

---

## Closing

This project started as an experiment in endurance but turned into a working **mapping platform**. With nearly an hour of safe flight, reliable telemetry, and support for professional payloads, it can handle large-scale agricultural and survey missions with ease.  

It’s not the end of the journey—VTOL and other improvements are on the horizon—but even now, the UAV shows what’s possible when you focus on efficiency, stability, and real-world usability.
