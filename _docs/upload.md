---
title: Upload
subtitle: Send it to the cloud
section: Train
order: 3
next_teaser: >-
  the dataset is staged in the cloud under your team's name. The next chapter
  turns it into a model.
---

The command prints two identifiers, and they aren't the same thing. The
**staged name** is what your dataset uploads as — the name you gave it at
record time, printed once. The **job handle** identifies the run itself.

{% capture expect %}
`uploading … MB … staged as <name>`, followed by the launch confirmation and a
job handle.
{% endcapture %}
{% include callout.html type="expect" label="You should see" body=expect %}

## Where your data lands

The upload goes to your team's own namespace, attributed to your API key. It's
your data: the sessions you record come back to you, and the fine-tune you
launch reads from your namespace, not a shared pool.

## The one honest wait

A dataset of fifty episodes with two camera streams is roughly 2 GB. On a fast
connection it moves in a couple of minutes. At an event it won't be a fast
connection — the same 2 GB takes anywhere from 10 to 60 minutes.[^wifi]

[^wifi]: One venue's WiFi, shared across every team recording at once.
