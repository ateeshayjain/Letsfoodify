<?php
/**
 * Title: Trust strip
 * Slug: foodify/trust-strip
 * Categories: foodify
 * Description: Four facts, stated plainly. Replaces the invented urgency counter.
 *
 * The outer group's layout is "default", NOT "constrained": a constrained wide
 * group holds its contents to the 760px reading width, so on the real site this
 * section sat in a narrow centred column while the shelves below it ran the
 * full 1200px — and the prototype, which does not emulate WordPress's layout
 * classes, showed it wide (found 5 Dec 2026).
 */
?>
<!-- wp:group {"align":"wide","style":{"spacing":{"padding":{"top":"var:preset|spacing|50","bottom":"var:preset|spacing|50","left":"var:preset|spacing|50","right":"var:preset|spacing|50"}},"border":{"top":{"width":"1px","style":"solid"},"bottom":{"width":"1px","style":"solid"}}},"borderColor":"line","layout":{"type":"default"}} -->
<div class="wp-block-group alignwide has-border-color has-line-border-color" style="border-top-width:1px;border-top-style:solid;border-bottom-width:1px;border-bottom-style:solid;padding-top:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50);padding-left:var(--wp--preset--spacing--50);padding-right:var(--wp--preset--spacing--50)">
<!-- wp:columns {"className":"fd-trust","style":{"spacing":{"blockGap":{"left":"var:preset|spacing|40"}}}} -->
<div class="wp-block-columns fd-trust">
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:paragraph {"fontSize":"base","style":{"typography":{"fontWeight":"600"}},"fontFamily":"display"} --><p class="has-display-font-family has-base-font-size" style="font-weight:600">No preservatives</p><!-- /wp:paragraph -->
<!-- wp:paragraph {"fontSize":"base","textColor":"mute"} --><p class="has-mute-color has-text-color has-base-font-size">Shelf life comes from drying, not chemistry.</p><!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:paragraph {"fontSize":"base","style":{"typography":{"fontWeight":"600"}},"fontFamily":"display"} --><p class="has-display-font-family has-base-font-size" style="font-weight:600">9–12 month shelf life</p><!-- /wp:paragraph -->
<!-- wp:paragraph {"fontSize":"base","textColor":"mute"} --><p class="has-mute-color has-text-color has-base-font-size">Printed on every pack and every product page.</p><!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:paragraph {"fontSize":"base","style":{"typography":{"fontWeight":"600"}},"fontFamily":"display"} --><p class="has-display-font-family has-base-font-size" style="font-weight:600">FSSAI licensed</p><!-- /wp:paragraph -->
<!-- wp:paragraph {"fontSize":"base","textColor":"mute"} --><p class="has-mute-color has-text-color has-base-font-size"><!--FOODIFY_FSSAI-->, on pack and on invoice.</p><!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:paragraph {"fontSize":"base","style":{"typography":{"fontWeight":"600"}},"fontFamily":"display"} --><p class="has-display-font-family has-base-font-size" style="font-weight:600">Made in Noida</p><!-- /wp:paragraph -->
<!-- wp:paragraph {"fontSize":"base","textColor":"mute"} --><p class="has-mute-color has-text-color has-base-font-size">Our own kitchen. Not white-labelled.</p><!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->
