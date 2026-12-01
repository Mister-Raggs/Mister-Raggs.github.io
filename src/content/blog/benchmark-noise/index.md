---
title: "How much of a 'better' model is just luck?"
date: 2026-11-30
description: "I measured how much noise hides in standard image-search benchmarks. Many published improvements are smaller than the noise floor."
tags: [machine-learning, evaluation, statistics, retrieval, vision-language-models]
---

In my [last post](/blog/cascade-scenario-retrieval/) I wrote about an AI challenge where my own test set fooled me. I rejected three ideas because they didn't
help on my development set, and a day later those same three ideas turned out to be my biggest wins. The reason was
simple once I saw it: my 711 test queries were really 64 situations, each described about 11 different ways. I thought
I had a big test. I had a small one wearing a disguise.

That made me wonder how common this is. A lot of AI research is judged on benchmarks with exactly this structure:
several descriptions of the same thing, counted as separate test questions. So after the challenge ended I spent a week
measuring how much noise hides in the standard benchmarks, and how often published improvements are bigger than that
noise.

## The setup, without the jargon

The benchmarks I looked at test image search. You give a model a sentence, and it has to find the matching photo among
a thousand or so. The score is the percentage of sentences where the model's first pick is right. When a paper says its
model is "1.5 points better", that's 1.5 percentage points more correct first picks.

Two benchmarks dominate this area:
- **Flickr30k**: 1,000 test photos, each with 5 human-written descriptions, so 5,000 test sentences;
- **COCO**: 5,000 test photos, again with 5 descriptions each, so 25,000 test sentences.

Any test set is a sample. Run the same two models on a different batch of photos and the gap between them would come
out a little different. Error bars capture that wobble. If one model beats another by less than the wobble, you can't
tell whether it's really better or just got luckier with this particular batch of photos.

The catch is the 5 descriptions per photo. If a photo is blurry or unusual, a model tends to miss most of its
descriptions, not just one. So the 5 descriptions aren't 5 independent tests. They behave more like 2 or 3. Counting
them as 5 makes results look more certain than they are.

## What I measured

I ran four experiments, from the most extreme case to the most realistic.

**1. My challenge data, the extreme case.** In the challenge benchmark, every situation was described about 11 ways,
and the descriptions were nearly interchangeable: if a model got one right, it almost always got all 11 right. The
honest error bars were about 3 times wider than the usual calculation said. For comparing two systems, the 11
rewordings of a situation were worth about 1.2 independent questions, not 11. When I re-checked two changes I had
adopted on my development set, both turned out to be within the noise. Neither was the improvement I'd believed it to
be, even though both looked "significant" at the time.

**2. Sixteen public models on COCO and Flickr30k.** Real human descriptions vary much more than templated ones, so the
effect is smaller: the honest error bars are about 1.3 times wider than the usual calculation. That's real, but modest.
The bigger finding was something else, which I'll come back to.

**3. Fine-tuned models, closer to what papers compare.** I trained five popular models from different families with the
same recipe and compared them the way a paper would. Stronger models agree on more photos, so the noise drops a bit,
but not much.

**4. Training luck.** Train the exact same recipe twice with different random seeds and you get slightly different
models. I trained 44 models across two architectures and four recipes to see how much that matters.

## What I found

**On Flickr30k, gaps under about 1.8 points between different models can't be trusted.** That's for fine-tuned models;
for off-the-shelf ones it's about 2.3. COCO is five times larger, so its threshold is about 1 point.

![The smallest gap you can trust on each benchmark, against the typical size of a published improvement](noise-floors.svg)

For context, I also surveyed recent papers. The typical claimed improvement over the previous best is about 1.2 to 1.7
points, and almost none of them report error bars. On Flickr30k, many published wins sit at or below the noise floor.
That doesn't mean those methods are bad. It means the evidence in that one number can't show they're better.

**The repeated descriptions make it worse, but they aren't the main problem.** They add about 30% to the noise on these
benchmarks, and about 200% on templated benchmarks like my challenge one. The bigger issue is simply that a thousand
test photos is not very many.

**Training luck is about as big as test-set luck.** For small tweaks to the same model, the wobble from random seeds was
about the same size as the wobble from the test photos. For two recipes about 0.3 points apart on average, comparing a single run
of each picked the opposite winner about a quarter of the time. Even on COCO, where a 0.3-point gap was clearly real, it
happened 8% of the time. And the usual significance test only accounts for the test photos, not
the seeds: two runs of the identical recipe came out "significantly different" more often than they should.

## What I'd suggest

If you build or compare models on these benchmarks:

1. **Report error bars, and compute them per photo, not per sentence.** It's a few lines of code: resample whole photos
   instead of individual descriptions.
2. **Treat gains under about 2 points on Flickr30k as unproven** unless they hold up on COCO or a second benchmark.
3. **For small ablations, run a few seeds.** One run per setting can point the wrong way.
4. **If your benchmark has templated or paraphrased queries, count the templates, not the queries.** That's where the
   gap between apparent and real test size is largest, and benchmarks generated by language models increasingly look
   like this.

None of this means benchmarks should have fewer descriptions per item. Rewordings are a fair test of whether a model
cares how you phrase things, and they're great training data. The problem is only in how they're counted. If you build
a benchmark with paraphrases, report how consistent models are across a situation's wordings as its own number, rather
than averaging it away.

## Caveats

- My fine-tuned models reached about 76-80% on Flickr30k. The very best models score higher and may have slightly
  smaller noise floors.
- The training-luck results cover standard fine-tuning of CLIP-style models. Other methods have been reported to vary a
  lot more between seeds.
- I checked my statistics with simulations where the right answer is known, re-ran the main experiment on different
  hardware, and had every number independently re-checked. The methods behave as they should, but these are still a
  handful of models on two benchmarks, not the whole field.

The broader point is the one my challenge taught me the hard way: before trusting a test, ask how many independent
things it really measures, and how big a difference it can actually detect. Usually the answer is "fewer" and "bigger
than you'd hope".
