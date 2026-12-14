# e2e tests

```bash
npm install
node e2e.js offline                       # no network writes
TEST_KEY=<key> node e2e.js live           # also submits ZZTEST data to the live backend, verifies it, cleans up
```

See `.claude/skills/e2e-test/SKILL.md` for the full process (when to run it, how to get the test key, troubleshooting).

The test key comes from `setupTestApi()` in `gas.js` (run it once in the Apps Script editor). Never commit the key.
