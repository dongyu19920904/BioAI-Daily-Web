---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/27
breadcrumbs: false
next: /en/2026-12/2026-12-27
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
A veteran aging researcher argues that biological age clock readings can swing significantly due to short-term states like pregnancy or surgery.
In Alzheimer's model mice, suppressing a brain immune-inflammatory pathway improved memory performance and amyloid plaque clearance.
Whether these mouse results will replicate in humans remains to be confirmed by clinical trials.
```

## **🔥 Today's Top 5 Highlights**

### 1. Veteran Aging Researcher Publicly Challenges Biological Age Clocks and Hallmarks-of-Aging Framework

Richard Miller, who led ITP (the Interventions Testing Program — a gold-standard mouse longevity project that validates lifespan-extending drugs simultaneously across three research centers using genetically diverse mice), has published a sole-author paper in *EMBO Journal* systematically questioning seven core assumptions in current aging research. 🔬 His sharpest critique targets biological age clocks: he cites findings showing that epigenetic clock readings rise during pregnancy and fall after delivery, with similar fluctuations appearing in hip-fracture surgery patients and severe COVID cases. He argues these swings alone are reason to doubt whether these clocks reliably measure aging rate — like a watch that runs fast or slow in special situations can't be trusted to tell the time. Miller also proposes replacing "biological age clocks" (odometers measuring current state) with "aging rate indicators" (ARIs — speedometers measuring how fast you're aging), which he thinks would let researchers gauge potential longevity drugs earlier. Reviewer João Pedro de Magalhães agreed with most of the critiques but held back on the claim that "aging has no single cause," noting most scientists in the field already accept this. Per [Lifespan.io's coverage](https://lifespan.io/richard-miller-has-seven-problems-with-geroscience/), the full paper is available in *EMBO Journal*.

[![Source image: Richard Miller Has Seven Problems With Geroscience](https://lifespan.io/wp-content/uploads/2026/12/Richard-Miller-Has-Seven-Problems-With-Geroscience-262x187.webp)](https://lifespan.io/richard-miller-has-seven-problems-with-geroscience/)

### 2. Suppressing a Brain Inflammation Pathway Improves Mouse Memory and Reduces Plaques

Microglia — the brain's immune cells responsible for clearing waste — get stuck in a chronic inflammatory state as Alzheimer's disease progresses, which tanks their ability to engulf amyloid plaques. This *Nature* study identifies a pathway called cGAS-STING as the key switch. 🧠 Normally it detects foreign DNA and triggers immune defense, but with age it gets mis-triggered by DNA leaking from the cells themselves, flipping microglia into a suppressed, low-clearance mode. The team injected STING inhibitors into 13–14-month-old Alzheimer's model mice (which already had plaques and memory deficits) and continued treatment through 17–18 months — the result was improved memory test performance and reduced plaque coverage. In microglia grown from human stem cells, blocking STING similarly restored amyloid uptake, though the transcription factor MEF2C had to be present for the effect to kick in. These results come from animal and in vitro experiments; whether they'll hold up in humans is still an open question. See [Lifespan.io's report](https://lifespan.io/blocking-inflammation-improves-amyloid-clearance-in-mice/) for the original study design.

![Blocking Inflammation Improves Amyloid Clearance in Mice](https://lifespan.io/wp-content/uploads/2026/12/Microglia-262x187.png)

### 3. Biological Age Estimates Can Swing by Several Years Within a Single Day

Rice University researchers tackled a neglected question: do blood-based biological age tests — which estimate aging by analyzing chemical marks on DNA or gene activity patterns — show meaningful variation within the same day due to the body's normal biochemical fluctuations? 📊 Per [Medical Xpress's report](https://medicalxpress.com/news/2026-12-biological-age-years-breakfast-bedtime.html), the study points squarely at the stability of biological age test results; specific sample sizes and numerical findings need to be verified against the original paper. This dovetails with Miller's critique of aging clock reliability and suggests you shouldn't read too much into a single test result as an accurate snapshot of your personal aging status.

### 4. Cooking Weekly Is Associated With Lower Dementia Risk

One observational study found that cooking for yourself at least once a week is associated with roughly a 25% lower dementia risk — and among older adults with weaker cooking skills, that association jumps to 67%, per [Science Daily's report](https://www.sciencedaily.com/releases/2026/12/261209060303.htm). 🍳 Worth noting: observational studies show association, not causation, so this doesn't confirm that cooking itself is what reduces risk. The specific study population, follow-up duration, and confounding factor controls need to be verified in the original paper.

[![Source image: This simple weekly habit is linked to up to 67% lower dementia risk](https://www.sciencedaily.com/images/1920/happy-senior-couple-in-kitchen-cooking-healthy.webp)](https://www.sciencedaily.com/releases/2026/12/261209060303.htm)

### 5. Clinical Trial Registered for Protein Complexes in Circulating Biofluids as Neurodegenerative Disease Biomarkers

A human study registered on ClinicalTrials.gov (ID [NCT06803784](https://clinicaltrials.gov/study/NCT06803784)) aims to validate whether protein structural complexes in circulating biofluids like blood can be used for early diagnosis and prognosis of neurodegenerative diseases including Alzheimer's. 🧪 The trial is currently in the registration stage — enrollment numbers, protocol details, and results haven't been made public yet. You can track progress directly on ClinicalTrials.gov.

---

## **⌘ Top Open-Source Projects**

### PKUDigitalHealth/PPG-age: Estimating Cardiovascular Biological Age From Fingertip Optical Signals

This tool from Peking University ([GitHub repo](https://github.com/PKUDigitalHealth/PPG-age)) uses photoplethysmography signals — the fingertip optical signals your smartwatch or pulse oximeter captures when measuring heart rate — to estimate the biological age of your cardiovascular system as a digital biomarker of heart health. The associated paper was published in *Communications Medicine* in 2025. It's a good fit for researchers interested in the intersection of wearable data and aging assessment; check the repo for model inputs, outputs, and usage requirements. Keep in mind: being able to estimate biological age is not the same as being validated to predict individual disease risk. Currently sitting at 7 stars, with the repo last active in December 2026.

### latypovt/pedsBrainAge: Brain Age Estimation Model for Pediatric Populations

This [repo](https://github.com/latypovt/pedsBrainAge) provides a brain age estimation model aimed at pediatric populations. Brain age is an estimated measure of brain development or aging state derived from neuroimaging data, and the gap between brain age and chronological age is commonly used to study neurodevelopmental abnormalities. The project is described as a "Pediatric Brain-age model" and suits researchers in neurodevelopmental fields. Input data requirements, licensing, and runtime conditions need to be checked in the repo documentation — brain age gap alone isn't enough to judge an individual's brain health. Last active December 2026, currently at 1 star.

---

## **❓ Related Questions**

### Does the fact that biological age clock readings fluctuate mean they're completely useless?

Not exactly. Miller's critique targets the practice of treating clock readings as the sole measure of "current biological age" — the fact that readings shift with short-term stressors like pregnancy and surgery suggests they're more likely reflecting immediate physiological state than a stable aging rate. His [*EMBO Journal* paper](https://lifespan.io/richard-miller-has-seven-problems-with-geroscience/) proposes developing "aging rate indicators" instead, measuring how fast you're aging rather than estimating an age value at a single point in time. The Rice University [study on intra-day fluctuations](https://medicalxpress.com/news/2026-12-biological-age-years-breakfast-bedtime.html) backs this up: a single test result shouldn't be read as a precise measurement of your personal aging status. Specific numbers are pending verification against the original paper.