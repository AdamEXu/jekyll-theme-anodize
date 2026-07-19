---
title: Fine-tune
subtitle: Train on your demos
section: Train
order: 4
---

One command reads the staged dataset and launches the run. Everything after
that is watching a number come down.

```shell
newt finetune --dataset my-dataset --status
```

{% capture body %}
Training loss falling is necessary, not sufficient. A model can fit fifty
sloppy demonstrations perfectly and still fail on the table.
{% endcapture %}
{% include callout.html type="warn" title="Loss is not success" body=body %}
