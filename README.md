# makefun-boost-x-20261219

This repository holds one day's entry for the make.fun Boost X bounty:
a small set of quote posts on X that boost recent @makefunai posts.
The chosen links live in `POSTS.json`, and `main.ts` checks that the
list is well formed before the entry is submitted.

[![make.fun · boost-x-daily-20261219-2000](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261219-2000/jink8904/makefun-boost-x-20261219/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261219-2000/jink8904/makefun-boost-x-20261219/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)

## Usage

You need Node 22.18 or newer. There is nothing to install and the
script makes no network calls.

```sh
node main.ts
```

It reads `POSTS.json`, confirms the file lists between one and four
post URLs with no blanks or repeats, prints them numbered with a
total, and exits with status 0 when everything checks out. If the
list is malformed, it explains the problem and exits non-zero instead.
