# Zeming (Romain) Chen (陈泽铭)

Dual-degree undergraduate in Translation Studies (Guangdong University of Foreign Studies) and Computer Science (Macao Polytechnic University)

contact@z-chen.dev · romain.is-a.dev · GitHub: github.com/RomainCHEN · LinkedIn: www.linkedin.com/in/zaamingcan · sspai: sspai.com/u/f60fywrz · Instagram: instagram.com/zaaming.can

**Research interests**, Human–AI complementarity in education · Learning analytics · Teacher-facing tools · Language assessment · Human-centred AI · Agent design & evaluation · Self-improving agent loops

## Education

### Dual bachelor’s degree: Translation Studies and Computer Science
*Guangdong University of Foreign Studies · Macao Polytechnic University · Guangzhou and Macao · Sep 2023 to Jun 2027 (expected)*

- Translation (GDUFS): EN–ZH translation, interpreting, CAT, Chinese culture in English; in progress: data mining and B.A. thesis *Grounded Transcreation of Chinese Audiovisual Titles* (Prof. Chen Lang).
- Computer science (MPU): data structures & algorithms, Python, Java, databases, discrete math, networks, software engineering, web development, AI, data science; in progress: NLP, machine translation, computer security.

## Research

### PaperCraft: a teacher-in-the-loop LLM authoring tool for Cambridge KET/PET
*Final year project · sole developer and research design · completed · May to Nov 2026*

- Designed an authoring harness (fixed call sequence, deterministic checks, error-aware retry) and an offline rule-induction loop audited by a second model family across 15 item types; only teacher-accepted rules reach later drafts.
- Piloted with two teachers; two accepted word-class rules shifted drafts on 40 paired topics per part (Holm-corrected). Final report submitted Nov 2026; manuscript in preparation for *IEEE Transactions on Learning Technologies* (IEEE TLT).

### Spokely: open-source English prosody score studio (spokely.z-chen.dev)
*Open-source Next.js studio (MIT) · sole developer and literature audit · Nov to Dec 2026*

- Built a streaming index-only LLM annotation harness with deterministic normalisation and client token-reconstruction checks (6 / 6 eval runs exact; 136 Vitest unit and 29 Playwright e2e tests) to mark breath groups, focus, weak forms, links and tone without altering a word.
- Added per-group MiMo TTS playback with client-timed pauses, 0.85–1.5× speed scaling and ASR word verification (calibrated on 22 transcripts), grounded in 176 references, a 40-paper 2023–2026 audit and five explicit counter-findings.

### Grounded Transcreation of Chinese Audiovisual Titles: Corpus Evidence, Multimodal Co-text and an LLM Harness
*B.A. thesis proposal in Translation Studies, GDUFS · sole author · supervised by Prof. Chen Lang · Oct 2026 to Apr 2027*

- Screened 3,240 films and 1,464 series (~55% zero literal overlap with CC-CEDICT) plus DramaBox micro-dramas; ran two-level LLM memorisation probes (0 / 30 micro-dramas recalled).
- Designed an ablatable four-step LLM harness (precedent retrieval, 3-tier corpus rules, synopsis self-check, justification) for evaluation via cross-family judge and L1 EN/ZH Best–Worst Scaling.

### IELTS Coach: agent skill for customised IELTS Speaking and Writing preparation
*Open-source learning tool (MIT) · sole developer · Jul 2026*

- Released an MIT-licensed agent skill that interviews learners via a multi-step form before generating band-calibrated answers across 100 topics (2026 Sep–Dec bank), with JSON cross-season state, a validated parser, a sprint-site generator and an MCP vision proxy.

### Transcreation in the age of generative AI: human translators versus LLMs in film title translation
*Co-authored paper in preparation · three-person faculty-advised team · Oct 2025 to present*

- Developed a three-tier cognitive-linguistic coding manual ranking four cultural-schema operations by cognitive load across a 100-pair bidirectional film-title corpus, and argued why overlap metrics such as BLEU penalise professional transcreation.

## Teaching

### Primary English Teacher, Cambridge KET
*Guangzhou Bella Education Technology · Guangzhou · May 2024 to Sep 2025*

- Taught two Cambridge KET classes and New Concept English; authored lesson plans, courseware and weekly practice sets, tracking mastery via periodic assessments.

### English Teaching Assistant, Middle School Division
*New Oriental Education & Technology Group · Foshan · Jan 2024 to Feb 2024*

- Supported middle-school English classes; tracked interaction frequency and topic mastery quantitatively to run differentiated tutoring and error-attribution reports for parents.

## Technical experience

### IT Department Intern
*Guangdong Dowstone Technology Co., Ltd. (SZSE: 300409) · Foshan · Jun 2026 to Aug 2026*

- Deployed quantised open-source LLMs on premises via Ollama and benchmarked inference throughput across configurations for model selection.
- Contributed to a RAG knowledge base over internal business documents (preprocessing and ingestion); supported ERP and WMS maintenance and testing.

## Awards & certifications

### First Place, CIUTI Short Video Contest, on the power of human translation and interpreting in the age of AI
*2025*

### Outstanding Volunteer, 5th World Media Summit, reception for the BBC and NHK delegations
*2023*

### NCRE Level 3, Linux application and development
*Certification*

## Skills

**Languages**, Cantonese (native) · Mandarin Chinese (native) · English (fluent, IELTS 7.5) · Japanese (intermediate, JLPT N4)

**Building**, TypeScript · React / Next.js · Python · Java · PostgreSQL / Supabase · LLM pipelines, RAG and agents

**Measurement**, Classical item analysis · SUS, NASA-TLX and rubric design · SQL · R

**Translation tools**, CAT tools: Trados, Déjà Vu

---

*Last updated 2026-12-05.*
