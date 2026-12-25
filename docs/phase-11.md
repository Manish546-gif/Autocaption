# Phase 11 · Cloudflare R2 for VEED

Website uploads follow the existing authenticated storage path. In local development the original stays on disk. A user who selects VEED and starts mask creation authorizes sending a silent copy. Only this copy uses the dedicated R2 credentials. The worker checks a signed byte range before submitting a paid request, passes the one-hour HTTPS URL to VEED, and deletes the temporary object when processing completes or fails. A failed transfer refunds the app charge and schedules free MODNet. Existing masks remain reusable.

## Account setup

1. Create a private Standard bucket in [Cloudflare R2](https://dash.cloudflare.com/?to=/:account/r2/overview). Keep public access off. The browser never contacts R2 in this flow, so it needs no bucket CORS rule.
2. Add an [object lifecycle rule](https://developers.cloudflare.com/r2/buckets/object-lifecycles/) deleting objects under private/veed/ after one day to cover interrupted workers.
3. Create [R2 S3 credentials](https://developers.cloudflare.com/r2/api/tokens/) with Object Read & Write scoped only to this bucket. Use the Access Key ID and Secret Access Key. Keep the values outside source control.
4. Set R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY in the root .env. R2_JURISDICTION stays empty for the default endpoint. Use eu, us or fedramp only when the bucket endpoint specifies it. Keep VEED_API_KEY on the server. The dedicated R2 settings take priority over generic S3 and VEED_PUBLIC_ORIGIN for temporary copies. Incomplete settings disable new VEED jobs.
5. Run pnpm check:r2. This uploads a random 256-byte probe, verifies a [signed read](https://developers.cloudflare.com/r2/api/s3/presigned-urls/), checks that anonymous access is denied, removes the object and confirms the link stops working. It never calls VEED and never prints credentials or signed URLs.
6. Restart pnpm dev or restart the API and worker together. Upload a clip, open Depth, choose VEED · Refined and create a mask. Verify the mask in preview and export. Keep MODNet selected for free local processing.

## Verification

pnpm test checks configuration, URL signing, ranged reads, cleanup, billing and fallback. The Chrome fixture uses TEST_R2=1 with the Phase 10 TEST_VEED fixture. It exercises the SDK presigner and real footage, with storage and VEED network calls simulated. This does not verify access to a live Cloudflare account.
