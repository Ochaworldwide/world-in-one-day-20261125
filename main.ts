// The World in One Day — Wednesday 25 November 2026.
// News-image entry for make.fun bounty news-image-20261125.
// Image: entry.png, 1024x1024 PNG, under 1 MiB, identical on every run.
// The entry is one hand-built front-page image, entry.png, drawn from the
// day's reporting: the US proposal for new tariffs on 14 trading partners,
// the Houthis' claimed strikes on Saudi Arabia's Ras Tanura refinery and
// Riyadh, Pakistan's first astronaut reaching Tiangong aboard Shenzhou-24,
// Huawei's conviction in a Brooklyn trial, Iran's claimed drone shootdowns
// over the Strait of Hormuz, and the day's briefs. This program simply
// delivers that image, byte for byte, to the grader's output directory —
// no network, fully deterministic.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outputDir, 'entry.png'));
