---
title: Own the run-loop
subtitle: The kit's deploy client
section: Develop
order: 3
---

Inference by name, observations in, actions out, at whatever rate your hardware
can sustain.

```python
from newt import Policy

policy = Policy.load("my-model")
while True:
    obs = robot.observe()
    robot.act(policy(obs, instruction="put the red cube in the bowl"))
```
