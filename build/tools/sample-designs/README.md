# Sample designs (5 Dec 2026)

Three designs asked for by the client's side, as images to pass around:

1. Home page — the prototype's home screen.
2. Product page — the prototype's Dal Makhni page.
3. Festive offer page — **a SAMPLE, not in the theme.** It is composed here, in
   `shots.js`, from the theme's own header, footer, step cards and product
   cards, with a new hero and terms block written in theme.json tokens only so
   it can move into the theme as a pattern if it is approved. The offer itself
   (NAYASAAL, 10% over ₹999, 26 Dec – 15 Jan) is a placeholder: the real page
   would read its code, amount, minimum and dates from the WooCommerce coupon
   named in `foodify_public_offer`.

    python3 ../render-preview.py                 # the prototype they are taken from
    node shots.js  <out-dir>                     # six full-length captures
    node board.js  <out-dir>                     # three boards: the laptop page + three phone screens

The phone is shown as three real screens (390×844: the top of the page and two
swipes down), with the tab bar and the sticky Add to cart bar in place. Not
shown in the LONG captures, because they stay fixed to the screen: the
phone's bottom tab bar, the View cart bar and the product page's sticky Add to
cart bar. Painted bowls stand in for photographs everywhere, the home hero
included. Ratings and reviews in the captures are prototype fixtures.
