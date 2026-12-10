


/**
 * portrait-sources.ts = Portrait Sources
 *
 * @summary
 * How the About portrait offers its copies to the browser: the width each
 * copy is listed by, and the width the portrait shows at. The page's image
 * and the preload in its raw page both read them from here, since a preload
 * that offers anything different has the browser fetch a second copy. It
 * imports nothing, so the build's config can read it as well as the page.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const POR_SIZ_STR = '(max-width: 768px) 11.0625rem, 19.6875rem'; // What: Portrait Sizes String. Why: The browser picks a copy before the stylesheet has laid the page out, so it has to be told how wide the portrait shows. How: This gives 177px at 768px and below and 315px above, the widths measured in all three engines, in the rem a sizes list reads, the browser's own default text size, so it follows a visitor's text size as the frame does.

// #endregion Constants



// #region Helpers

// #region porSouFun

/**
 * porSouFun = Portrait Sources Function
 *
 * @summary
 * Lists the portrait's three copies by their widths in pixels, the form an
 * image's srcset and a preload's imagesrcset share.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param smaUrlStr - Small URL String: The 315px copy's address.
 * @param medUrlStr - Medium URL String: The 531px copy's address.
 * @param larUrlStr - Large URL String: The 945px copy's address.
 *
 * @returns The copies' addresses and widths, separated by commas.
 *
 * @example
 * ```ts
 * porSouFun('/a.webp', '/b.webp', '/c.webp')
 * // => '/a.webp 315w, /b.webp 531w, /c.webp 945w'
 * ```
 *
*/

const porSouFun = ( smaUrlStr : string, medUrlStr : string, larUrlStr : string ) : string => `${ smaUrlStr } 315w, ${ medUrlStr } 531w, ${ larUrlStr } 945w`; // What: Portrait Sources Function. Why: A phone shouldn't download the copy a dense wide screen needs. How: This pairs each copy's address with its width.

// #endregion porSouFun

// #endregion Helpers



// #region Exports

export { POR_SIZ_STR, porSouFun }; // What: Named Exports. Why: The About page and the build's config offer the same copies. How: This exports the portrait's sizes and the function that lists its copies.

// #endregion Exports


