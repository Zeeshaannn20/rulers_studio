# Analytics end to end test

Checks consent, Meta Pixel, Conversions API (with a local mock of Meta), GA4/Clarity events, forms and failure handling.

1. `node scripts/analytics-test/mock.js` (mock of graph.facebook.com on port 4599)
2. `NEXT_PUBLIC_GA_ID=G-TESTTEST00 NEXT_PUBLIC_CLARITY_ID=testclar01 npx next build`
3. `META_CAPI_ACCESS_TOKEN=local_test_token META_GRAPH_BASE=http://127.0.0.1:4599 RAZORPAY_KEY_ID=rzp_test_local RAZORPAY_KEY_SECRET=localsecret npx next start -p 3100`
4. `node scripts/analytics-test/e2e.js` (needs Playwright with Chromium)

These are local test values only. Never use them on Vercel.
