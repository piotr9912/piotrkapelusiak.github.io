# Piotr Kapelusiak · Engineering portfolio

[Open portfolio](https://piotr9912.github.io/piotrkapelusiak.github.io/)

A static portfolio of financial operations projects. The page uses plain HTML, CSS and JavaScript. No build step or external runtime dependencies are required. Open index.html locally or run `python -m http.server 8080` in the repository root.

## Editing the portfolio

- Edit the profile, skills and contact links in index.html.
- Each entry in projects.js contains the display name, project description, repository slug, category, stack, problem, implementation and demo evidence. The first six entries are featured.
- Check every project dialog, category filter, theme and mobile navigation after editing.
- The previous page is preserved on the archive/pre-fde-919099d branch.

## Illustration

The animated globe is a decorative visualization of financial centres. It represents no live transactions or client relationships. Its local land mask is derived from public-domain Natural Earth 1:50m data via world-atlas. Reduced motion preferences are respected.

### world-atlas notice
Copyright 2013-2019 Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

## Interactive examples

- [Case presentations](cases.html) cover six decisions with synthetic examples.
- [Pulse](pulse.html) runs the exported anomaly dashboard with precomputed scores from transaction-anomaly-detection.
- [Gauge](gauge.html) packages two outputs of gauge.scoring.evaluate. The alternative replaces the FX-101 candidate answer, quote and citation with the baseline values, keeping timings and costs fixed. The browser applies the release thresholds. Run ai-model-evaluation-platform locally for new datasets.

No backend, model credentials or customer data are deployed. Test the original Hold, corrected Pass and a 600 ms Hold before publishing an update.
