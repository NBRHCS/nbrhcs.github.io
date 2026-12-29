# Changelog

## 1.1.0 · 2026-12-29 · pending review (not deployed)
- Added bilingual public CV V2.5 PDFs with the mobile number permanently removed and portfolio link included. Updated the verified resume content and expected graduation date; original job-application PDFs remain private.
- Added the bilingual Cyclistic capstone case study with verified saved aggregate results, methodology, recommendations, limitations and an accessible comparison table. Cyclistic is the featured project; DataRefiner remains available.
- Updated the professional email on both language versions, including contact and resume.
- Pinned GitHub Actions to verified Node 24-compatible revisions; retained project Node 22 and manual, main-only Pages deployment.
- Extended static release, localization, accessibility and browser tests for both projects.
- Addressed SVGO transitive security advisories via scoped temporary patched-version overrides; clean npm audit reports zero vulnerabilities. Added an SVG selector regression check; remote CI must confirm the revised dependency tree. Prior validation passed all 54 browser tests and failed only the old audit.
- Added owner-approved bilingual Cyclistic repository, compatible PDF report and chart gallery links. Public repository visibility and anonymous access to all three linked destinations verified; no raw data or private source files are copied into the site. See [review report](docs/v1.1.0-review.md).

## 1.0.0 · 2026-12-12
- Prepared the bilingual static site for https://nbrhcs.github.io/ with a manual Pages workflow.
- Fixed an indexing bug where the shell string false could be interpreted as enabled. Validated both modes.
- Passed 45 Linux browser tests across Chromium, Firefox and WebKit. [Validation run](https://github.com/NBRHCS/nbrhcs.github.io/actions/runs/49011715729).
- npm audit reported five moderate affected packages via css-what 7.0.0. Review dependency updates before the next deployment. Do not force incompatible upgrades.
- GitHub ran the checkout/setup actions under Node 24 with a runtime deprecation warning. The project uses Node 22.24.0.

## 1.0.0-rc.2 · 2026-12-12
- Separated public sources from private review evidence.
- Matched translated case-study sections and corrected English 404 links.
- Revised bilingual career introduction, project evidence, printable resume and email copying.
- Added static-host routing, fragment, clipboard, text scaling and responsive checks.
- Removed unused font packages and redundant Node installation. Use Node 22.24.0.

## 1.0.0-rc.1
Initial bilingual candidate with DataRefiner and the Google Data Analytics credential.
