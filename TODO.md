# TODO: Replace GAM Ads with AdSense Display1/2/3

## Approved Plan Steps
1. [x] Rewrite `src/components/AdSlot.jsx` to render AdSense `<ins>` tags (GAM -> AdSense).
2. [x] Update `index.html`: Remove GPT defineSlot script block.
3. [x] Update all AdSlot usages across Layout.jsx, index.jsx, detail1.jsx, Cart.jsx, Checkout.jsx, OrderSuccess.jsx: Replace `divId` props with `adSlot` (6507385014 for ex-d1, 2382204108 for d2, 3503714080 for d3). Reward/detail ads mapped to display2.
4. [x] Test: GAM scripts removed, AdSlot rewritten to AdSense `<ins>` with new slots (display1: 6507385014, display2: 2382204108, display3: 3503714080). Run `npm run dev` to verify ads appear (check pagead2 requests, no GPT errors).
5. [ ] Complete: Run `attempt_completion`.
