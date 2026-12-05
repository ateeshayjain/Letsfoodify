<?php
/**
 * Title: Reviews — real ones
 * Slug: foodify/reviews
 * Categories: foodify
 * Description: Google Business Profile reviews. Replaces three testimonials attributed to the same name.
 *
 * The outer group's layout is "default", NOT "constrained": a constrained wide
 * group holds its contents to the 760px reading width, so on the real site this
 * section sat in a narrow centred column while the shelves below it ran the
 * full 1200px — and the prototype, which does not emulate WordPress's layout
 * classes, showed it wide (found 5 Dec 2026).
 */
?>
<!-- wp:group {"align":"wide","style":{"spacing":{"padding":{"top":"var:preset|spacing|80","bottom":"var:preset|spacing|80","left":"var:preset|spacing|50","right":"var:preset|spacing|50"}}},"backgroundColor":"kraft-pale","className":"fd-reviews-section","layout":{"type":"default"}} -->
<div class="wp-block-group alignwide fd-reviews-section has-kraft-pale-background-color has-background" style="padding-top:var(--wp--preset--spacing--80);padding-bottom:var(--wp--preset--spacing--80);padding-left:var(--wp--preset--spacing--50);padding-right:var(--wp--preset--spacing--50)">
<!-- wp:heading {"fontSize":"2xl"} -->
<h2 class="wp-block-heading has-2-xl-font-size">What customers say</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"fontSize":"base","textColor":"mute","style":{"spacing":{"margin":{"bottom":"var:preset|spacing|50"}}}} -->
<p class="has-mute-color has-text-color has-base-font-size" style="margin-bottom:var(--wp--preset--spacing--50)">Pulled live from our Google Business Profile. Real names, real counts — nothing written in-house.</p>
<!-- /wp:paragraph -->
<!-- wp:shortcode -->
[foodify_google_reviews limit="3"]
<!-- /wp:shortcode -->
</div>
<!-- /wp:group -->
