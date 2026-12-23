---
title: "retriewell"
description: "A small open-source tool that tells you whether a retrieval model is really better than another one, or just got lucky on the test set. pip install retriewell."
date: "Dec 6 2026"
repoURL: "https://github.com/Mister-Raggs/retriewell"
tags: ["Python"]
---

Retrieval benchmarks describe each item several ways: five captions per image on COCO and Flickr30k, about 40 per video on MSVD. They then score every caption as if it were an independent test. It isn't. A model that misses a hard video misses most of its captions, so the usual error bars come out too small, about 3 times too small on MSVD. And a single training run can't tell you whether a small gain came from the method or from the seed.

`retriewell` fixes the counting:

- it groups queries by the item they describe;
- given several runs per system, it counts training-seed noise as noise;
- it reports the interval, a p-value, the smallest gap the comparison could detect, and a verdict.

```
pip install retriewell
```

It reads the standard run and qrels files, or similarity matrices, and ships with Flickr30k example data so the quick start runs as is.

It came out of my [CASCADE challenge](/blog/cascade-scenario-retrieval/) work and the paper [How Much of a Retrieval Gain Is Noise?](https://arxiv.org/abs/2612.10224). The [blog post](/blog/benchmark-noise/) explains the findings without the jargon.
