---
title: Record
subtitle: Capture and curate
section: Train
order: 2
next_teaser: >-
  your dataset has a name and good takes behind it. The next chapter turns it
  into a model.
---

You drove the arm. Recording turns that driving into data. Each time you
complete the task, the kit saves one **episode** — the synchronized robot state
and both camera streams for that single attempt.

Recording happens in the starter kit's recording tool — the same local site you
drove from. With the kit installed, launch it from the repo root:

```shell
pixi run learn
```

Then open `http://localhost:3000` and go to its **Collect** page.

{% capture body %}
The task label is what makes an episode trainable. The model is
language-conditioned, so every episode carries a written instruction, and an
empty or placeholder task label produces a dataset that trains nothing.
{% endcapture %}
{% include callout.html type="info" title="An empty task label trains nothing" body=body %}

## Culling is your half of the honesty

You will not perform the task perfectly every time, and you shouldn't try to.
Record honestly, then cull the takes that missed — the ball rolled out of the
gripper, the arm ran short of reach, the attempt didn't finish. Catching a miss
at the table costs one tag; the same miss found after upload is a hunt through
look-alike episodes.

| Signal | Keep | Cull |
|---|---|---|
| Task completed | yes | no |
| Gripper slipped mid-motion | no | yes |
| Slow but correct | yes | no |

## Your dataset, ready by name

There's no separate export to run here. The next chapter's one command reads
straight from what you just recorded — the dataset name you set on the Collect
page — and does the conversion, the upload, and the launch itself.
