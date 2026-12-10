


// #region Imports

import { expect    } from '@playwright/test';     // What: Expect. Why: Each check passes only when the right copy loads. How: This asserts on what each check reads.
import { opePagFun } from '../support/states.ts'; // What: Open Page Function. Why: The About page renders once its own code has loaded. How: This opens it and waits until it has rendered.
import { test      } from '@playwright/test';     // What: Test. Why: Each kind of screen is its own test. How: This declares them.

// #endregion Imports



/**
 * portrait.spec.ts = Portrait Spec
 *
 * @summary
 * Checks how the About page's portrait loads, in whichever engine the project
 * runs, from the production build, since only the build writes the page's
 * preloads. Each kind of screen downloads one copy, the one that suits it,
 * and the page's raw HTML asks for the portrait and the page's own files
 * without waiting for the app's script.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const ABO_URL_STR = 'http://localhost:5206/about';                          // What: About URL String. Why: The preloads exist only in the build. How: This is the About page on the preview server the config starts.
const POR_FIL_REG = /\/(self-portrait(?:-small|-medium)?)-[\w-]{8}\.webp$/; // What: Portrait File Regular Expression. Why: A built copy's name carries a hash. How: This matches any copy and captures its name without the hash.

const SCR_CAS_ARR = [ // What: Screen Case Array. Why: The right copy depends on the screen's width and density. How: Each row names a kind of screen, the copy it should load, its density, and its width.


	{ copStr : 'self-portrait-small',  denNum : 1.75, namStr : "PageSpeed's phone", widNum : 412  }, // What: PageSpeed Phone Row. Why: PageSpeed's test phone is the one that flagged the large copy. How: This expects the smallest copy.
	{ copStr : 'self-portrait-medium', denNum : 3,    namStr : 'a dense phone',     widNum : 390  }, // What: Dense Phone Row. Why: The densest phones need three pixels for each one shown. How: This expects the middle copy.
	{ copStr : 'self-portrait-small',  denNum : 1,    namStr : 'a desktop',         widNum : 1440 }, // What: Desktop Row. Why: An ordinary desktop shows one pixel for each one sent. How: This expects the smallest copy.
	{ copStr : 'self-portrait',        denNum : 2,    namStr : 'a dense desktop',   widNum : 1440 }  // What: Dense Desktop Row. Why: A dense desktop needs more than the middle copy holds. How: This expects the largest copy.


];

// #endregion Constants



// #region Module Init

for ( const scrCasObj of SCR_CAS_ARR ) { // What: Screen Case Loop. Why: Every kind of screen is checked the same way. How: This declares one test per row.


	test( `${ scrCasObj.namStr } downloads only the portrait that suits it`, async ( { browser : broInsObj } ) => { // What: Portrait Copy Test. Why: A phone shouldn't download a desktop's photo, and a preload that disagrees with the page's image would download two. How: This opens the built page on the row's screen and checks which copies were asked for and which one shows.


		const broCotObj = await broInsObj.newContext( { deviceScaleFactor : scrCasObj.denNum, viewport : { height : 844, width : scrCasObj.widNum } } ); // What: Browser Context Object. Why: A page's density is set when its context is made. How: This makes one with the row's screen.
		const curPagObj = await broCotObj.newPage();                                                                                                     // What: Current Page Object. Why: The check needs a page on that screen. How: This opens one.
		const porNamSet = new Set< string >(); // What: Portrait Name Set. Why: A second copy downloaded is the fault being looked for. How: This gathers the name of each copy asked for.


		curPagObj.on( 'request', ( reqCurObj ) => { // What: Request Listener. Why: The network shows which copies were fetched, whether by the preload or the image. How: This records each portrait request's copy.


			const porNamStr = reqCurObj.url().match( POR_FIL_REG )?.[ 1 ]; // What: Portrait Name String. Why: Only the portrait's requests count. How: This reads the copy's name, if the request is for one.


			if ( porNamStr ) porNamSet.add( porNamStr ); // What: Portrait Name Add. Why: Each copy is listed once. How: This keeps the name.


		} );



		await opePagFun( curPagObj, ABO_URL_STR ); // What: About Open Call. Why: The portrait loads with the page. How: This opens the built page and waits for it to render.


		const porImaLoc = curPagObj.locator( '#main img' ); // What: Portrait Image Locator. Why: The portrait is the page's only photo. How: This finds it.


		await porImaLoc.evaluate( ( imaCurEle ) => ( imaCurEle as HTMLImageElement ).decode() ); // What: Portrait Decode Wait. Why: The copy shown is settled once the photo has loaded. How: This waits until it's ready to draw. // What: Type Assertion Note. Why: A locator hands back a plain element. How: The locator matches only img elements.


		expect( [ ...porNamSet ] ).toEqual( [ scrCasObj.copStr ] ); // What: One Copy Assertion. Why: The screen needs one copy, the right one. How: This checks it's the only one asked for.
		expect( await porImaLoc.evaluate( ( imaCurEle ) => ( imaCurEle as HTMLImageElement ).currentSrc ) ).toMatch( new RegExp( `/${ scrCasObj.copStr }-[\\w-]{8}\\.webp$` ) ); // What: Shown Copy Assertion. Why: The copy fetched has to be the one the page shows. How: This checks the image's chosen address. // What: Type Assertion Note. Why: A locator hands back a plain element. How: The locator matches only img elements.



		await broCotObj.close(); // What: Context Close Call. Why: A context made by hand isn't closed by the test runner's page fixture. How: This closes it.


	} );


}



test( "the About page's files load without waiting for the app's script", async ( { page : curPagObj } ) => { // What: Early Files Test. Why: Found only once the app's script runs, the portrait and the page's own files reach a slow phone late. How: This refuses the app's script, so nothing but the raw page can ask for a file, and checks each one is still asked for.


	const filReqArr = [ POR_FIL_REG, /\/about-[\w-]{8}\.css$/, /\/about-[\w-]{8}\.js$/ ].map( ( filNamReg ) => curPagObj.waitForRequest( filNamReg ) ); // What: File Request Array. Why: The requests can start before the page finishes loading. How: This starts waiting for the portrait, the page's stylesheet, and its script.


	await curPagObj.route( /\/assets\/index-[\w-]{8}\.js$/, ( rouCurObj ) => rouCurObj.abort() ); // What: App Script Refusal. Why: The app's script would ask for the files itself. How: This fails its request.

	await curPagObj.goto( ABO_URL_STR ); // What: About Page Navigation. Why: The raw page carries the tags. How: This loads the built page.

	await Promise.all( filReqArr ); // What: File Requests Wait. Why: Each file has to be asked for by the raw page. How: This waits for all three, failing when one never comes.


} );

// #endregion Module Init


