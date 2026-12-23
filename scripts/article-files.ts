


// #region Imports

import { existsSync    } from 'node:fs';                  // What: Exists Sync. Why: Each photo or video an article names has to be in its folder. How: This checks the file is there.
import { fileURLToPath } from 'node:url';                 // What: File URL To Path. Why: The articles folder is found from this file's own location. How: This turns its URL into a path.
import { parMarFun     } from '../src/utils/markdown.ts'; // What: Parse Markdown Function. Why: Each article's details live in its file. How: This reads its front matter and body the same way the site does.
import { readdirSync   } from 'node:fs';                  // What: Read Directory Sync. Why: Every folder under src/articles is one article. How: This lists them.
import { readFileSync  } from 'node:fs';                  // What: Read File Sync. Why: Each article's details are in its article.md. How: This reads the file's text.
import { TOP_REC_ARR   } from '../src/ui/topics.ts';      // What: Topic Record Array. Why: An article's topic has to be one the site lists. How: This lists the topics.


import type { ArtRecTyp } from '../src/ui/article-record.ts'; // What: Article Record Type. Why: The site and the scripts read the same details. How: This types each article's record.

// #endregion Imports



/**
 * article-files.ts = Article Files
 *
 * @summary
 * Reads the published articles for code that runs in Node rather than in the
 * browser, such as the build writing each article's own page or the summaries
 * the site's own catalog (src/ui/articles.ts) lists. It reads each article
 * with the site's own Markdown reader, works out its reading time, and lists
 * the articles in address order, so the sitemap's order never shifts when an
 * article is added. It also refuses a broken article: a missing field, an
 * unknown or repeated topic, or a photo or video that isn't in its folder
 * throws an error naming the article, which stops the build and the dev
 * server before a broken article can ship.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Module State
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const ART_DIR_STR = fileURLToPath( new URL( '../src/articles/', import.meta.url ) ); // What: Article Directory String. Why: Every article's folder sits in src/articles. How: This resolves that folder from this file's own location.
const REA_WOR_NUM = 200;                                                             // What: Reading Words Number. Why: An article's reading time is estimated from its length. How: This is a relaxed reading pace of 200 words a minute, suiting the site's readers.

// #endregion Constants



// #region Helpers

// #region artRecFun

/**
 * artRecFun = Article Record Function
 *
 * @summary
 * Reads one article's file into its record. The front matter has to give the
 * title, the topics (a comma-separated list of the site's topic
 * identifiers, the main topic first, with no repeats), the summary, and the
 * published date, and every photo or video the body names has to sit in the
 * article's folder; anything missing, unknown, or repeated throws, naming the
 * article. The reading time counts the words in the body's blocks, rounded up
 * to a whole minute.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param artIdeStr - Article Identifier String: The article's address, which
 *                    is its folder's name.
 *
 * @returns The article's record.
 *
 * @example
 * ```ts
 * artRecFun('why-is-my-wi-fi-so-slow') // => the Wi-Fi article's record
 * ```
 *
*/

function artRecFun ( artIdeStr : string ) : ArtRecTyp {


	const { bloRecArr, froMatObj } = parMarFun( readFileSync( `${ ART_DIR_STR }${ artIdeStr }/article.md`, 'utf8' ) ); // What: Block Record Array. Why: The article's body names its media. How: This takes the parser's blocks. // What: Front Matter Object. Why: The article's details are its front matter's keys. How: This takes the parser's key and value pairs.



	// #region Article Checks

	for ( const keyNamStr of [ 'published', 'summary', 'title', 'topics' ] ) { // What: Required Key Loop. Why: Every article needs these four fields to show anywhere. How: This checks each one.


		if ( !froMatObj[ keyNamStr ] ) throw new Error( `Article "${ artIdeStr }" is missing its ${ keyNamStr } in the front matter.` ); // What: Missing Key Guard. Why: A missing field would show as a blank on the site. How: This stops the build, naming the article and the field.


	}



	const topIdeArr = froMatObj.topics.split( ',' ).map( ( topRawStr ) => topRawStr.trim() ); // What: Topic Identifier Array. Why: An article can belong to several topics. How: This splits the front matter's comma-separated list, trimming each identifier.


	for ( const topIdeStr of topIdeArr ) { // What: Topic Check Loop. Why: Every topic an article names has to be one the site lists. How: This checks each identifier.


		if ( !TOP_REC_ARR.some( ( topRecObj ) => topRecObj.ideStr === topIdeStr ) ) throw new Error( `Article "${ artIdeStr }" has an unknown topic, "${ topIdeStr }".` ); // What: Unknown Topic Guard. Why: An article under a topic the site doesn't list would never show under a filter. How: This stops the build, naming the article and its topic.


	}



	if ( new Set( topIdeArr ).size !== topIdeArr.length ) throw new Error( `Article "${ artIdeStr }" names a topic more than once.` ); // What: Repeated Topic Guard. Why: A repeated topic would show its pill twice. How: This stops the build, naming the article.



	for ( const bloRecObj of bloRecArr ) { // What: Media Check Loop. Why: Every photo or video an article names has to be in its folder. How: This checks each media block's file.


		if ( bloRecObj.kinStr === 'media' && !existsSync( `${ ART_DIR_STR }${ artIdeStr }/${ bloRecObj.souStr }` ) ) throw new Error( `Article "${ artIdeStr }" names ${ bloRecObj.souStr }, which isn't in its folder.` ); // What: Missing Media Guard. Why: A missing photo would show as a broken image. How: This stops the build, naming the article and the file.


	}

	// #endregion Article Checks



	// #region Reading Time

	const bodTexStr = bloRecArr.map( ( bloRecObj ) => 'iteArr' in bloRecObj ? bloRecObj.iteArr.flat() : 'inlArr' in bloRecObj ? bloRecObj.inlArr : [] ).flat().map( ( inlTokObj ) => inlTokObj.texStr ).join( ' ' ); // What: Body Text String. Why: The reading time counts the words a reader reads. How: This gathers the text of every heading, paragraph, tip, and list item.
	const reaMinNum = Math.max( 1, Math.ceil( bodTexStr.split( /\s+/ ).filter( Boolean ).length / REA_WOR_NUM ) );                                                                                                   // What: Reading Minutes Number. Why: Each article shows how long it takes to read. How: This divides the word count by the reading pace, rounding up to at least a minute.

	// #endregion Reading Time



	return { // What: Article Record Return. Why: Each consumer reads the details by name. How: This maps the front matter's keys onto the record's.


		ideStr : artIdeStr,              // What: Identifier String. Why: An article's address is its folder's name. How: This is the folder's name.
		minNum : reaMinNum,              // What: Minutes Number. Why: The site shows the article's reading time. How: This is the estimate in whole minutes.
		pubStr : froMatObj.published,    // What: Published String. Why: The sitemap and the preview tags carry the publication date. How: This is the front matter's published date.
		sumStr : froMatObj.summary,      // What: Summary String. Why: The article's preview describes it with its summary. How: This is the front matter's summary.
		titStr : froMatObj.title,        // What: Title String. Why: The article's page and image are named by its title. How: This is the front matter's title.
		topArr : topIdeArr,              // What: Topic Array. Why: The article is listed under each of its topics, and its image shows the main one. How: This is the front matter's topic identifiers, the main topic first.
		updStr : froMatObj.updated ?? '' // What: Updated String. Why: A revised article's sitemap entry carries its last change. How: This is the front matter's updated date, or empty.


	};


}

// #endregion artRecFun

// #endregion Helpers



// #region Module State

const ART_FIL_ARR = readdirSync( ART_DIR_STR, { withFileTypes : true } ).filter( ( dirEntObj ) => dirEntObj.isDirectory() ).map( ( dirEntObj ) => dirEntObj.name ).sort( ( dirOneStr, dirTwoStr ) => dirOneStr.localeCompare( dirTwoStr ) ).map( ( dirNamStr ) => artRecFun( dirNamStr ) ); // What: Article File Array. Why: Each consumer needs every article's details. How: This sorts the article folders by name, their addresses, and reads each article into its record.

// #endregion Module State



// #region Exports

export { ART_FIL_ARR, artRecFun }; // What: Named Exports. Why: Code that runs in Node, such as the build, reads the articles. How: This exports the list and the reader for one article.

// #endregion Exports


