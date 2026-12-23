


// #region Imports

import { ART_FIL_ARR } from '../../scripts/article-files.ts'; // What: Article File Array. Why: A topic's count follows its articles. How: This lists every article with its topics.
import { expect      } from '@playwright/test';               // What: Expect. Why: A narrowed state is ready only once the list has changed. How: This waits until it has.
import { STA_REC_ARR } from './states.ts';                    // What: State Record Array. Why: The narrowed states reuse the Articles page's phone and desktop states. How: This lists the shared states, from which the Articles ones are picked.
import { TOP_REC_ARR } from '../../src/ui/topics.ts';         // What: Topic Record Array. Why: A topic's count is worked out from its label. How: This lists the topics, whose labels give their identifiers.


import type { Page      } from '@playwright/test'; // What: Page. Why: Choosing a topic drives a Playwright page. How: This types the pill action's page parameter.
import type { StaRecTyp } from './states.ts';      // What: State Record Type. Why: The narrowed states are opened like any other state. How: This types the narrowed state lists.

// #endregion Imports



/**
 * articles.ts = Articles
 *
 * @summary
 * The Articles page's narrowed states, for the suites that check every state
 * a visitor can reach: the list narrowed to one topic by pressing its pill,
 * and narrowed to another by an address naming it, the way Home's topic tiles
 * and a shared link open the page, each at the page's phone and desktop
 * widths. Every topic holds at least one article, so the empty topic's
 * invitation is a look no control reaches and isn't listed. These states stay
 * out of the shared state list, since the rendering suite captures every state
 * there against a baseline. It also words the count a narrowed list shows,
 * worked out from the articles, so a topic gaining an article changes no test.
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

const ART_STA_ARR = STA_REC_ARR.filter( ( staRecObj ) => staRecObj.patStr === '/articles' ); // What: Articles State Array. Why: Each narrowed state is opened at the Articles page's phone and desktop widths. How: This picks the Articles rows from the shared state list.


const ADR_STA_ARR : StaRecTyp[] = ART_STA_ARR.map( ( staRecObj ) => ( { // What: Address State Array. Why: An address naming a topic opens the list already narrowed, as Home's topic tiles do. How: For each Articles state, this copies the state with the "Internet & Wi-Fi" topic added to its address, and names it after the state.


	...staRecObj, // What: State Record Spread. Why: The address state keeps the Articles state's viewport. How: This copies the row.

	ideStr : `${ staRecObj.ideStr }-address`, // What: Identifier String. Why: Each test names its width and how the topic was chosen. How: This adds address to the Articles state's name, such as articles-desktop-address.
	patStr : '/articles?topic=internet-wi-fi' // What: Path String. Why: The topic parameter narrows the list as the page loads. How: This names the "Internet & Wi-Fi" topic in the address.


} ) );

// #endregion Constants



// #region Helpers

// #region couTexFun

/**
 * couTexFun = Count Text Function
 *
 * @summary
 * Words the count the Articles page shows when the list is narrowed to one
 * topic, counting the articles that list the topic among their topics, so a
 * check reads the same count the page works out.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param topLabStr - Topic Label String: The topic's name, as its pill shows
 *                    it.
 *
 * @returns The count's text, such as "Showing 5 articles about Mac".
 *
 * @example
 * ```ts
 * couTexFun('Mac') // => 'Showing 5 articles about Mac'
 * ```
 *
*/

const couTexFun = ( topLabStr : string ) : string => { // What: Count Text Function. Why: The narrowed counts change whenever a topic gains an article. How: This works the count out from the articles.


	const topIdeStr = TOP_REC_ARR.find( ( topRecObj ) => topRecObj.labStr === topLabStr )?.ideStr ?? '';  // What: Topic Identifier String. Why: The articles name their topics by identifier. How: This looks the identifier up by the label.
	const couValNum = ART_FIL_ARR.filter( ( artFilObj ) => artFilObj.topArr.includes( topIdeStr ) ).length; // What: Count Value Number. Why: The count is how many articles list the topic. How: This counts them.



	return `Showing ${ couValNum } ${ couValNum === 1 ? 'article' : 'articles' } about ${ topLabStr }`;


};

// #endregion couTexFun



const PIL_STA_ARR : StaRecTyp[] = ART_STA_ARR.map( ( staRecObj ) => ( { // What: Pill State Array. Why: Pressing a topic's pill narrows the list and leaves that pill pressed, a state of its own. How: For each Articles state, this copies the state, presses "Scams & Safety" in its action, and names it after the state.


	...staRecObj, // What: State Record Spread. Why: The pill state keeps the Articles state's path and viewport. How: This copies the row.

	ideStr : `${ staRecObj.ideStr }-pill`, // What: Identifier String. Why: Each test names its width and how the topic was chosen. How: This adds pill to the Articles state's name, such as articles-desktop-pill.

	actFun : async ( curPagObj : Page ) => { // What: Action Function. Why: The state shows the list narrowed by a pressed pill. How: This presses "Scams & Safety" and waits until the count names it.


		await curPagObj.getByRole( 'button', { name : 'Scams & Safety' } ).click(); // What: Pill Click Call. Why: A topic other than the address state's shows a different article in the list. How: This presses its pill.

		await expect( curPagObj.getByText( couTexFun( 'Scams & Safety' ) ) ).toBeVisible(); // What: Narrowed List Assertion. Why: The checks read the page only once the filter has applied. How: This waits until the count names the topic.


	}


} ) );

// #endregion Helpers



// #region Exports

export { ADR_STA_ARR, couTexFun, PIL_STA_ARR }; // What: Named Exports. Why: The Articles page's narrowed states and counts are shared across suites. How: This exports the address and pill state lists and the count wording.

// #endregion Exports


