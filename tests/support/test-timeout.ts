import { setDefaultTimeout } from "bun:test";

// The per-test timeout guards against hangs; it is not a speed requirement. Agent checks run on a
// slow, shared host where a delivery test that takes under a second locally can exceed Bun's
// 5-second default. A test that needs its own limit still passes it explicitly.
//
// Bun applies this only to the first test file of a run, so it covers `bun test <one file>`. Every
// longer run gets the same limit from `--timeout 60000` in package.json and the Check workflow;
// tests/scripts/test-timeout.test.ts fails when one of them loses the flag.
setDefaultTimeout(60_000);
