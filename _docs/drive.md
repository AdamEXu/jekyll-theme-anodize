---
title: Drive
subtitle: Calibrate and teleoperate
section: Train
order: 1
next_teaser: >-
  your arm moves when you move. The next chapter turns that driving into data.
---

Before your robot can learn a task, you have to perform it yourself. Driving the
arm by hand is the physical skill every later step is built on.

{% capture body %}
This guide assumes an SO-101 end to end. These pages will still walk you through
data collection, but the robot controls and model training are yours to
implement — start from [Your robot](/docs/record/).
{% endcapture %}
{% include callout.html title="Bringing a different robot?" body=body %}

The SO-101 drives via teleoperation: you move the leader arm, and the follower
arm copies your motion in real time. The starter kit includes teleop controls
and recording tools.[^rerun]

With the starter kit installed, from the repo root run:

```shell
pixi run learn
```

That command serves the kit's course site at `http://localhost:3000` — a web app
that runs on your own machine, because it talks directly to the arms and cameras
plugged into it.

## Calibrating both arms

Calibration teaches the software where each joint's travel begins and ends. Do
it once per arm, and redo it any time you re-seat a horn or swap a servo.

1. Power both arms and connect them over USB.
2. Open the **Setup** page and pick the leader arm's serial port.
3. Sweep each joint to both extremes when prompted.
4. Repeat for the follower.

{% capture expect %}
`calibration written · 6 joints · leader` on the leader pass, then the same line
for the follower.
{% endcapture %}
{% include callout.html type="expect" label="You should see" body=expect %}

## Verifying teleop

Move the leader slowly. The follower should track within a few degrees and stop
where you stop. If it lags or jitters, check the servo bus voltage before you
touch any gains.

[^rerun]: Rerun is the visualizer the kit streams robot state and camera frames into.
