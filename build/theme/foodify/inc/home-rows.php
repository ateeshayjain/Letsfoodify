<?php
/**
 * The home page's rows (client, 9 Nov 2026 — Blinkit's stacked shelves):
 * Bestsellers · Just add hot water · Under ₹200 · Jain meals.
 *
 * Each row is a core Query Loop in templates/front-page.html carrying one
 * extra key in its query, `fdRow`, and nothing else that names a term. The
 * filter below turns that key into the query — by SLUG and by price, never by
 * a term id, because ids differ between staging and production and a template
 * that hard-codes one shows the wrong row (or none) after cutover.
 *
 * On a phone a row is a strip that swipes sideways; from 782px it is one row
 * of four with "See all" (style.css, "Home rows"). In-stock meals only: a
 * shelf is for buying, and "Sold out" four times in a strip reads as a shop
 * running down.
 *
 * @package Foodify
 */
declare( strict_types = 1 );
defined( 'ABSPATH' ) || exit;

/**
 * The rows, in order. One place: the template's headings and links, the query
 * args, the prototype and the tests all read this.
 *
 * @return array<string,array{title:string,see_all:string}>
 */
function foodify_home_rows(): array {
	return [
		'bestsellers' => [ 'title' => 'Bestsellers',        'see_all' => '/shop/?orderby=popularity' ],
		'hot-water'   => [ 'title' => 'Just add hot water', 'see_all' => '/shop/?filter_prep=hot-water' ],
		'under-200'   => [ 'title' => 'Under ₹200',         'see_all' => '/shop/?max_price=200' ],
		'jain'        => [ 'title' => 'Jain meals',         'see_all' => '/shop/?filter_dietary=jain' ],
	];
}

/**
 * The WP_Query args a row adds to the loop's own (which already ask for
 * products, by popularity, in stock). Unknown key → no change.
 *
 * @return array{tax_query?:array,meta_query?:array}
 */
function foodify_home_row_query_args( string $row ): array {
	$tax = static fn( string $taxonomy, string $slug ): array => [ 'tax_query' => [ [ 'taxonomy' => $taxonomy, 'field' => 'slug', 'terms' => [ $slug ] ] ] ];
	switch ( $row ) {
		case 'hot-water':
			return $tax( 'pa_prep', 'hot-water' );
		case 'jain':
			return $tax( 'pa_dietary', 'jain' );
		case 'under-200':
			return [ 'meta_query' => [ [ 'key' => '_price', 'value' => 200, 'compare' => '<=', 'type' => 'NUMERIC' ] ] ];
		default:
			return [];
	}
}

/**
 * A row on a site with no product post type (WooCommerce not active) matches
 * nothing. Without this the loop block drops the unknown post type and falls
 * back to POSTS — "Bestsellers" listed "Hello world!" on a blank install.
 */
function foodify_home_row_guard( array $query, bool $has_products ): array {
	if ( ! $has_products ) {
		$query['post__in'] = [ 0 ];
	}
	return $query;
}

/** Merge a row's args into a loop's, keeping whatever tax/meta clauses the loop already had. */
function foodify_home_row_merge( array $query, array $add ): array {
	foreach ( [ 'tax_query', 'meta_query' ] as $k ) {
		if ( empty( $add[ $k ] ) ) {
			continue;
		}
		$have        = isset( $query[ $k ] ) && is_array( $query[ $k ] ) ? $query[ $k ] : [];
		$query[ $k ] = array_merge( $have, $add[ $k ] );
		if ( count( $query[ $k ] ) > 1 && ! isset( $query[ $k ]['relation'] ) ) {
			$query[ $k ]['relation'] = 'AND';
		}
	}
	return $query;
}

/**
 * The cart page's "You might also like": best sellers minus what is already in
 * the cart, so it never offers a meal the shopper has. Returned as the loop
 * args to merge; no ids, no change.
 *
 * @param array<int,int> $in_cart product (and parent) ids on the cart's lines
 */
function foodify_cart_suggest_args( array $query, array $in_cart ): array {
	$ids = array_values( array_unique( array_filter( array_map( 'intval', $in_cart ) ) ) );
	if ( ! $ids ) {
		return $query;
	}
	$have                   = isset( $query['post__not_in'] ) && is_array( $query['post__not_in'] ) ? array_map( 'intval', $query['post__not_in'] ) : [];
	$query['post__not_in'] = array_values( array_unique( array_merge( $have, $ids ) ) );
	return $query;
}

/**
 * Back / forward buttons for every sideways strip: the home page's shelves,
 * the cart's "You might also like" and Buy again (client, 5 Dec 2026: "Where
 * are the buttons to scroll it?"). A phone can swipe, but nothing said it
 * could, and a laptop with a narrow window cannot swipe at all.
 *
 * The buttons are added by the script, only where the strip actually runs
 * past its edge, and are hidden again when it does not (a laptop shows four
 * cards and no strip). Each says which shelf it moves; the end it is at is
 * disabled. No server state: safe on a cached page.
 */
function foodify_strip_scroll_script(): string {
	return <<<'JS'
(function () {
  var SEL = '.fd-row ul.fd-products--row, .fd-again__list';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ARROW = { '-1': 'M15 5l-7 7 7 7', '1': 'M9 5l7 7-7 7' };
  function button(dir, shelf) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'fd-strip-nav__btn'; b.dataset.dir = dir;
    b.setAttribute('aria-label', (dir === '1' ? 'Show more in ' : 'Back in ') + shelf);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + ARROW[dir] + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return b;
  }
  function setup(list) {
    if (list.fdNav) return;
    var sec = list.closest('.fd-row, .fd-again'); if (!sec) return;
    var h = sec.querySelector('h2'), shelf = h ? h.textContent.trim() : 'this shelf';
    var nav = document.createElement('div');
    nav.className = 'fd-strip-nav'; nav.hidden = true;
    nav.appendChild(button('-1', shelf)); nav.appendChild(button('1', shelf));
    var head = sec.querySelector('.fd-row__head');
    if (head) head.insertBefore(nav, head.querySelector('.fd-row__all'));
    else { var t = sec.querySelector('.fd-again__title'); if (!t) return; t.parentNode.insertBefore(nav, t.nextSibling); }
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      list.scrollBy({ left: Number(b.dataset.dir) * list.clientWidth * 0.9, behavior: still ? 'auto' : 'smooth' });
    });
    list.addEventListener('scroll', function () { update(list); }, { passive: true });
    list.fdNav = nav;
  }
  function update(list) {
    var nav = list.fdNav; if (!nav) return;
    var over = list.scrollWidth > list.clientWidth + 1;
    if (nav.hidden === over) nav.hidden = !over;      // only when it changes: the observer below watches it
    if (!over) return;
    var b = nav.querySelectorAll('button');
    b[0].disabled = list.scrollLeft <= 1;
    b[1].disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  }
  function scan() { [].forEach.call(document.querySelectorAll(SEL), function (l) { setup(l); update(l); }); }
  var queued = 0;
  function later() { if (!queued) queued = requestAnimationFrame(function () { queued = 0; scan(); }); }
  scan();
  window.addEventListener('resize', later);
  window.addEventListener('load', later);
  // Strips that arrive later (Buy again, a re-rendered cart) or come into view.
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
JS;
}

/* -------------------------------------------------------------------------
 * WordPress from here down.
 * ---------------------------------------------------------------------- */

if ( ! function_exists( 'add_action' ) ) {
	return;   // loaded by the test harness
}

add_filter( 'query_loop_block_query_vars', static function ( array $query, $block ) {
	$row = is_object( $block ) && isset( $block->context['query']['fdRow'] ) ? (string) $block->context['query']['fdRow'] : '';
	if ( '' !== $row ) {
		$query = foodify_home_row_guard( $query, post_type_exists( 'product' ) );
	}
	if ( 'cart-suggest' === $row ) {
		$ids = [];
		if ( function_exists( 'WC' ) && WC()->cart ) {
			foreach ( WC()->cart->get_cart() as $item ) {
				$ids[] = (int) ( $item['product_id'] ?? 0 );
				$ids[] = (int) ( $item['variation_id'] ?? 0 );
			}
		}
		return foodify_cart_suggest_args( $query, $ids );
	}
	return '' === $row ? $query : foodify_home_row_merge( $query, foodify_home_row_query_args( $row ) );
}, 20, 2 );

/* The strips' back / forward buttons, where there are strips. */
add_action( 'wp_footer', static function (): void {
	if ( is_front_page() || ( function_exists( 'is_cart' ) && is_cart() ) ) {
		echo '<script>' . foodify_strip_scroll_script() . '</script>'; // phpcs:ignore WordPress.Security.EscapeOutput -- static script.
	}
}, 30 );
