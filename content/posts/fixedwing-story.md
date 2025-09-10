---
id: "fixedwing-story"
title: "Behind the Build: Fixed-Wing UAV for Aerial Mapping"
date: "2025-02-22"
tags: ["UAV", "Mapping", "Projects"]
excerpt: "From trial-and-error crashes to reliable 50-minute flights, here’s how we built a fixed-wing UAV for large-scale mapping in palm oil plantations."
---

# Behind the Build: Fixed-Wing UAV for Aerial Mapping

Mapping is supposed to run on a schedule. In our operation, aerial surveys must be flown periodically throughout the year to keep plantation maps up to date. On paper that looks straightforward. In practice, **UAV operations rarely run smoothly**—weather shifts, hardware glitches, and software failures stack up, and the breakdown time makes it hard to stick to schedule.  

Commercial UAVs that can cover large areas are powerful but **expensive to buy and maintain**. Even smaller drones like DJI units, with limited coverage, are costly. When they break, spare parts take weeks and repairs require the vendor. That means downtime we can’t afford, and no way to fix small issues ourselves in the field.  

That’s what pushed us to take a different approach: learn how these aircraft work, then build one we could operate and maintain ourselves.

---

## From Kits to Crashes

We started with commercial units, then experimented with kits designed for FPV hobbyists. The goal was to **modify them into mapping-capable fixed-wings** with long endurance and stability. It took months, then years, of trial and error.  

Crashes were frequent at the beginning. Skills weren’t there yet, knowledge gaps were wide, and every test flight revealed something new to fix. One of the toughest moments came when we had to **demonstrate the UAV in front of top management**. The pressure was overwhelming: one failure could derail confidence in the entire initiative. The flight didn’t go well, and the fallout was heavy with threats and criticism. But instead of shutting down the project, that experience forced us to improve and build the confidence that eventually made the UAV reliable.

---

## Field-Proven in Plantations

Today, the UAV operates primarily in **palm oil plantations**. Conditions there are rarely forgiving: narrow gaps for takeoff, rough terrain for landings, and unpredictable wind. The aircraft survives because of a **powerful motor, durable structure, and careful piloting**. Strong performance in tricky environments became one of its defining strengths.  

Endurance was tested incrementally. Each flight pushed a little further until we were confident it could return safely with at least a **30% reserve battery margin**. That conservative approach gave operators confidence to stretch missions without risking loss.

---

## Workflow in Practice

A typical mission starts with **surveying for a ground control station (GCS) spot and safe landing area**. Once that’s locked in, the team digitizes the survey boundary into shapefiles, splits the AOI into chunks the UAV can handle, and loads the missions.  

On good days, the aircraft flies **5–8 sorties**, each covering around **250 hectares** (slightly less when operating far from the GCS). A week of flights generates terabytes of imagery, which is processed into **orthomosaics and canopy models (CMF)**.  

The workflow is handled by a **two-man team**: one pilot, one crew. Feedback from colleagues and clients has been strong—requests for survey data keep coming, proving the value of what the UAV delivers.

---

## Specs at a Glance

- **Endurance:** ~50 minutes (30% reserve)  
- **Coverage:** ~250 ha/flight  
- **Cruise speed:** ~12 m/s  
- **Range:** Up to 35 km  
- **Telemetry:** Stable up to 12 km in flat terrain  
- **Payload:** 3–5 kg, tested with **Sony A5100 + 16mm lens**  

These numbers mean one fixed-wing sortie can replace several multirotor flights, cutting downtime and operational cost.

---

## Lessons Learned

- **Design is compromise.** Every reinforcement for durability had to be balanced against weight and endurance.  
- **Telemetry matters.** Long flights are only valuable if operators can monitor them in real time.  
- **Pressure is part of growth.** Early failures, even in front of management, pushed the team to refine and persist.  
- **Field ruggedness counts.** The ability to belly-land safely in plantations made the UAV usable in real operations, not just in theory.  

---

## What’s Next

The UAV currently operates **BVLOS (Beyond Visual Line of Sight)**, delivering consistent mapping missions. Next steps include:  

- Extending endurance further.  
- **VTOL (Vertical Take-Off and Landing)** modifications to simplify launch and recovery.  
- Integrating advanced payloads like **multispectral sensors and LiDAR** for higher-value datasets.  

Each upgrade will keep the core principle intact: build tools that are **efficient, reliable, and maintainable in the field**.

---

## Closing

From hobby kits and crashes to a stable mapping platform, this fixed-wing UAV is the result of persistence and problem-solving. It now delivers high-quality survey data at scale—efficiently, affordably, and under the control of the operators who built it.  
