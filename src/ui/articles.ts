


// #region Imports

import { relErrFun } from '../utils/reload.ts';  // What: Reload Error Function. Why: An article's file may be gone once a new version of the site is live. How: The text loader passes a failed load to it, which reloads the site.
import { traProFun } from '../utils/promise.ts'; // What: Track Promise Function. Why: An article's page reads its text through React's use(), which shouldn't wait on text already loaded. How: This marks each text's promise with its outcome once it settles.


import type { ArtRecTyp } from './article-record.ts'; // What: Article Record Type. Why: The catalog lists every article's details. How: This types them.

// #endregion Imports



/**
 * articles.ts = Articles
 *
 * @summary
 * The help article catalog. Every article's details, such as its title,
 * topic, and reading time, come with the app, newest first, since the lists
 * show them all, while each article's text is a file of its own that loads
 * only when its page needs it. The build reads and checks the details
 * (artSumFun in vite.config.ts), so a broken article never gets this far.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const ART_REC_ARR = Object.values( import.meta.glob< ArtRecTyp >( '../articles/*/article.md', { eager : true, import : 'default', query : '?summary' } ) ).sort( ( artOneObj, artTwoObj ) => artTwoObj.pubStr.localeCompare( artOneObj.pubStr ) || artOneObj.titStr.localeCompare( artTwoObj.titStr ) ); // What: Article Record Array. Why: The pages list every article, newest first. How: This gathers each article's details, which the build's summary plugin reads from its file, and sorts them by published date, newest first, then by title.
const ART_TEX_OBJ = import.meta.glob< string >( '../articles/*/article.md', { import : 'default', query : '?raw' } ); // What: Article Text Object. Why: Only an article's own page needs its text. How: This maps each article file's path to a function that loads its text as a file of its own.

// #endregion Constants



// #region Module State

const ART_PRO_MAP = new Map< string, Promise< string > >(); // What: Article Promise Map. Why: React's use() needs the same promise each time a page asks for the same article. How: This keeps each article's loading promise once it's asked for.

// #endregion Module State



// #region Helpers

// #region artTexFun

/**
 * artTexFun = Article Text Function
 *
 * @summary
 * Loads an article's whole Markdown text, as a file of its own, the first
 * time it's asked for, reloading the site if the file has gone, and hands
 * back the same promise every time after, marked with its outcome once it
 * settles, so React's use() reads a text already loaded without waiting. It
 * expects the address of an article the catalog lists.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param artIdeStr - Article Identifier String: The article's address, its
 *                    folder's name.
 *
 * @returns A promise that resolves with the article's text.
 *
 * @example
 * ```ts
 * artTexFun('why-is-my-wi-fi-so-slow') // => the Wi-Fi article's text
 * ```
 *
*/

function artTexFun ( artIdeStr : string ) : Promise< string > {


	const oldProObj = ART_PRO_MAP.get( artIdeStr ); // What: Old Promise Object. Why: A text asked for before shouldn't load again. How: This reads the article's promise, if there is one.


	if ( oldProObj ) return oldProObj; // What: Loaded Guard. Why: React needs the same promise each time. How: This hands back the one already made.



	const newProObj = traProFun( ART_TEX_OBJ[ `../articles/${ artIdeStr }/article.md` ]().catch( relErrFun ) ); // What: New Promise Object. Why: The text loads the first time it's asked for. How: This starts loading its file, reloading the site if the file has gone, and tracks the promise.


	ART_PRO_MAP.set( artIdeStr, newProObj ); // What: Promise Store Call. Why: The next request for the article should find it. How: This keeps the promise under the article's address.



	return newProObj; // What: Promise Return. Why: The caller reads the text from it. How: This hands back the new promise.


}

// #endregion artTexFun

// #endregion Helpers



// #region Exports

export { ART_REC_ARR, artTexFun }; // What: Named Exports. Why: The article catalog is read from one place. How: This exports the articles' details and the loader for one article's text.

// #endregion Exports


