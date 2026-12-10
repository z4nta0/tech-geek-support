


// #region Imports

import { ART_REC_ARR  } from './ui/articles.ts';                 // What: Article Record Array. Why: Only an address naming a real article has text to load. How: preRouFun looks the address's article up in it.
import { artTexFun    } from './ui/articles.ts';                 // What: Article Text Function. Why: An article's page needs its text, which loads as a file of its own. How: preRouFun starts loading it before the first render.
import { HomPagCom    } from './pages/home/home.tsx';            // What: Home Page Component. Why: The site's root address is its home page, so its code comes with the app's rather than after it. How: The Home route renders it.
import { matchPath    } from 'react-router';                     // What: Match Path. Why: The first page's code is loaded before anything renders. How: preRouFun matches the address against each route's path.
import { NavBarCom    } from 'techgeek-design/ui/nav.tsx';       // What: Navigation Bar Component. Why: Every page starts with the TechGeek family's shared bar. How: This renders above the routes.
import { PAG_LIN_ARR  } from './ui/page-links.ts';               // What: Page Link Array. Why: The family's shared navigation links to the site's pages. How: This is the list the root hands it.
import { relErrFun    } from './utils/reload.ts';                // What: Reload Error Function. Why: A page's file may be gone once a new version of the site is live. How: The page loader passes a failed load to it, which reloads the site.
import { Route        } from 'react-router';                     // What: Route. Why: Each page is matched to its path. How: This declares one route per page.
import { Routes       } from 'react-router';                     // What: Routes. Why: Only one page should render for any path. How: This renders the first route whose path matches.
import { SitFooCom    } from 'techgeek-design/ui/footer.tsx';    // What: Site Footer Component. Why: Every page ends with the TechGeek family's shared footer. How: This renders below the routes.
import { Suspense     } from 'react';                            // What: Suspense. Why: A page whose code hasn't loaded yet can't render. How: This holds the routes, and a page waiting on its code keeps the page before it on screen, since the router changes pages in a transition.
import { traProFun    } from './utils/promise.ts';               // What: Track Promise Function. Why: A page whose code has loaded should render without waiting. How: This marks each page's loading promise with its outcome.
import { use          } from 'react';                            // What: Use. Why: A page waits for its code the first time. How: LazPagCom reads the page's loading promise with it.
import { useLocation  } from 'react-router';                     // What: Use Location. Why: Each page change remounts the page, replaying its entrance. How: This reads the current path for the routes' key.
import { useScrTopFun } from 'techgeek-design/ui/scroll-top.ts'; // What: Use Scroll Top Function. Why: A new page should open at its top rather than where the last one was scrolled. How: The app root calls it from inside the router.


import type { JSX       } from 'react';                            // What: JSX. Why: The component declares the element it returns. How: This types its return as a JSX element.
import type { PagLinTyp } from 'techgeek-design/ui/link-types.ts'; // What: Page Link Type. Why: The call to action follows the package's page link shape. How: This types it.
import type { SisLinTyp } from 'techgeek-design/ui/link-types.ts'; // What: Sister Link Type. Why: The sister sites follow the package's sister link shape. How: This types them.

// #endregion Imports



/**
 * app.tsx = App
 *
 * @summary
 * The site's root component, mounted by main.tsx inside the router: the bar,
 * the main landmark holding whichever page the address matches, and the
 * footer, the bar and footer coming from the shared techgeek-design package
 * with this site's details. The routes are keyed by the current path, so
 * every change of page mounts the new page fresh and its entrance fade plays
 * again. Every page but Home loads its code as a file of its own the first
 * time it's shown, and preRouFun loads the first page's code, and an
 * article's text, before anything renders. A new page is added as another
 * route here, with its loader.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Helpers
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const AVA_LAB_STR = 'Free help, answered within 24 hours';    // What: Availability Label String. Why: The phone menu reassures a visitor on any page that help is free and quick. How: The bar shows it in the drawer's label beside its pulsing dot.
const SIT_EMA_STR = 'contact@techgeek.support';               // What: Site Email String. Why: The phone menu offers the site's contact address. How: The bar links it from the drawer.
const SIT_TAG_STR = 'Patient tech help for everyday people.'; // What: Site Tagline String. Why: The phone menu ends on the site's tagline, and the footer shows it under its mark. How: The bar and the footer both show it.
const WOR_END_STR = '.support';                               // What: Wordmark Ending String. Why: The family's wordmark ends in each site's own domain. How: The bar's wordmark and the footer's copyright both show it after TechGeek.

const CTA_LIN_OBJ : PagLinTyp = { labStr : 'Ask a Question', patStr : '/contact' }; // What: Call-To-Action Link Object. Why: The bar's one button invites a visitor to ask a question, the site's main action. How: The bar and the drawer both route it to the Contact page. // What: Label String. Why: The button names its action. How: This reads "Ask a Question". // What: Path String. Why: The button leads to the question form. How: This routes to /contact.



const PAG_LOD_OBJ : Record< string, () => Promise< JSX.Element > > = { // What: Page Load Object. Why: Each page but Home loads its code only when it's shown, so a visitor downloads only the pages they open. How: This maps each route's path to a function that loads its page as a file of its own and gives back the page's element.


	'*'               : () => import( './pages/not-found/not-found.tsx' ).then( ( pagModObj ) => <pagModObj.NotFouCom /> ), // What: Not Found Loader. Why: Unknown addresses need a page of their own. How: This loads the 404 page.
	'/about'          : () => import( './pages/about/about.tsx' ).then( ( pagModObj ) => <pagModObj.AboPagCom /> ),         // What: About Loader. Why: Who answers the questions has its own page. How: This loads the About page.
	'/articles'       : () => import( './pages/articles/articles.tsx' ).then( ( pagModObj ) => <pagModObj.ArtLisCom /> ),   // What: Articles Loader. Why: The help articles have their own page. How: This loads the Articles page.
	'/articles/:slug' : () => import( './pages/article/article.tsx' ).then( ( pagModObj ) => <pagModObj.ArtPagCom /> ),     // What: Article Loader. Why: Each article has its own address. How: This loads the article page, which loads its article's text in turn.
	'/contact'        : () => import( './pages/contact/contact.tsx' ).then( ( pagModObj ) => <pagModObj.ConPagCom /> )      // What: Contact Loader. Why: The question form has its own page. How: This loads the Contact page.


};



const SIS_LIN_ARR : SisLinTyp[] = [ // What: Sister Link Array. Why: TechGeek.support is one of three sister sites, and a visitor here may want z4nta0's portfolio or a greeting card. How: The footer links to each row in the same tab.


	{ labStr : 'TechGeek.dev',   urlStr : 'https://techgeek.dev/'   }, // What: Developer Link Row. Why: A visitor may want to see the developer behind the site. How: This links to TechGeek.dev.
	{ labStr : 'TechGeek.cards', urlStr : 'https://techgeek.cards/' }  // What: Cards Link Row. Why: A visitor may want a greeting card. How: This links to TechGeek.cards.


];

// #endregion Constants



// #region Module State

const PAG_PRO_MAP = new Map< string, Promise< JSX.Element > >(); // What: Page Promise Map. Why: React's use() needs the same promise each time a page is shown. How: This keeps each route's loading promise once it's asked for.

// #endregion Module State



// #region Helpers

// #region pagLodFun

/**
 * pagLodFun = Page Load Function
 *
 * @summary
 * Loads a route's page, as a file of its own, the first time it's asked for,
 * reloading the site if the file has gone, and hands back the same promise
 * every time after, marked with its outcome once it settles, so React's
 * use() renders a page already loaded without waiting. It expects one of
 * PAG_LOD_OBJ's paths.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param rouPatStr - Route Path String: The route's path, as PAG_LOD_OBJ keys
 *                    it.
 *
 * @returns A promise that resolves with the page's element.
 *
 * @example
 * ```ts
 * pagLodFun('/about') // => <AboPagCom />
 * ```
 *
*/

function pagLodFun ( rouPatStr : string ) : Promise< JSX.Element > {


	const oldProObj = PAG_PRO_MAP.get( rouPatStr ); // What: Old Promise Object. Why: A page asked for before shouldn't load again. How: This reads the route's promise, if there is one.


	if ( oldProObj ) return oldProObj; // What: Loaded Guard. Why: React needs the same promise each time. How: This hands back the one already made.



	const newProObj = traProFun( PAG_LOD_OBJ[ rouPatStr ]().catch( relErrFun ) ); // What: New Promise Object. Why: The page loads the first time it's asked for. How: This starts loading its file, reloading the site if the file has gone, and tracks the promise.


	PAG_PRO_MAP.set( rouPatStr, newProObj ); // What: Promise Store Call. Why: The next request for the route should find it. How: This keeps the promise under the route's path.



	return newProObj; // What: Promise Return. Why: The caller reads the page from it. How: This hands back the new promise.


}

// #endregion pagLodFun



// #region preRouFun

/**
 * preRouFun = Preload Route Function
 *
 * @summary
 * Loads what the page at an address needs before the site first renders, so
 * the first page never waits on its own code: the page's code, unless it's
 * Home, whose code comes with the app's, and, on an article's page, the
 * article's text. An address no route names loads the 404 page.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param adrPatStr - Address Path String: The address's path.
 *
 * @returns A promise that settles once the page's code and text are loaded,
 *          with no value.
 *
 * @example
 * ```ts
 * preRouFun('/articles/why-is-my-wi-fi-so-slow') // => Promise<void>
 * ```
 *
*/

async function preRouFun ( adrPatStr : string ) : Promise< void > {


	if ( matchPath( '/', adrPatStr ) ) return; // What: Home Guard. Why: Home's code comes with the app's. How: This returns at once on the root address.



	const artSluStr = matchPath( '/articles/:slug', adrPatStr )?.params.slug;                                                            // What: Article Slug String. Why: An article's page also needs its article's text. How: This reads the slug on an article's address, or undefined.
	const rouPatStr = Object.keys( PAG_LOD_OBJ ).find( ( patKeyStr ) => patKeyStr !== '*' && matchPath( patKeyStr, adrPatStr ) ) ?? '*'; // What: Route Path String. Why: The address's route decides which page loads. How: This finds the first route path the address matches, or the catch-all.


	await Promise.all( [ pagLodFun( rouPatStr ), ...ART_REC_ARR.some( ( artRecObj ) => artRecObj.ideStr === artSluStr ) ? [ artTexFun( artSluStr! ) ] : [] ] ); // What: Load Wait Call. Why: The first render shouldn't start until its page can render whole. How: This waits for the page's code and, for an article the catalog lists, its text, side by side. // What: Non-Null Note. Why: The slug is undefined off an article's address. How: The text loads only when the slug matched an article's own address.


}

// #endregion preRouFun

// #endregion Helpers



// #region Components

type LpcProTyp = { rouPatStr : string }; // What: Lazy-Page-Component Props Type. Why: The lazy page needs to know which route it shows. How: This types its one prop.

// #region LazPagCom

/**
 * LazPagCom = Lazy Page Component
 *
 * @summary
 * Renders a route's page once its code has loaded, suspending the first
 * time until it has, which keeps the page before it on screen, since the
 * router changes pages in a transition. After that, and for the first page,
 * which preRouFun loads before anything renders, it renders at once.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.rouPatStr - Route Path String: The route's path, as PAG_LOD_OBJ
 *                          keys it.
 *
 * @returns The route's page.
 *
 * @example
 * ```tsx
 * LazPagCom({ rouPatStr }) // => <LazPagCom />
 * ```
 *
*/

function LazPagCom ( { rouPatStr } : LpcProTyp ) : JSX.Element {


	return use( pagLodFun( rouPatStr ) ); // What: Page Element Return. Why: The page renders once its code has loaded. How: This reads the route's page element from its loading promise, suspending until it's there.


}

// #endregion LazPagCom



// #region AppRooCom

/**
 * AppRooCom = App Root Component
 *
 * @summary
 * The top of the component tree: renders the bar, the page the address
 * matches inside the main landmark, and the footer, so every page shares the
 * same frame. The routes take the current location and use its path as their
 * key, so moving to another page replaces the old page's tree rather than
 * updating it, which restarts the new page's entrance animation. It calls
 * useScrTopFun so a link opens its page at the top, as a real page load
 * would, or at its section when it names one, while back, forward, and a
 * reload return the visitor to where they were.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns A fragment holding the bar, the main landmark, and the footer.
 *
 * @example
 * ```tsx
 * AppRooCom() // => <AppRooCom />
 * ```
 *
*/

function AppRooCom () : JSX.Element {


	const curLocObj = useLocation(); // What: Current Location Object. Why: The routes remount on each change of page. How: This reads the router's current location.



	useScrTopFun(); // What: Scroll Top Call. Why: Every link to another page should open it at its top, a link with a hash at its section, and back, forward, and a reload where the visitor was. How: This calls the hook from the root, which stays mounted across every route.



	return (


		<>{ /* What: App Fragment. Why: The bar, the main landmark, and the footer sit directly in the mount element. How: This groups them without a wrapper. */ }


			<NavBarCom
				avaLabStr={ AVA_LAB_STR }
				ctaLinObj={ CTA_LIN_OBJ }
				emaAdrStr={ SIT_EMA_STR }
				pagLinArr={ PAG_LIN_ARR }
				tagLinStr={ SIT_TAG_STR }
				worEndStr={ WOR_END_STR }
			/>{ /* What: Navigation Bar Component. Why: Every page starts with the family's shared bar. How: This renders it above the page with this site's details. */ }



			<main
				id='main'

				tabIndex={ -1 } // What: Main Focus Target. Why: The bar's skip link moves focus here, and a main element can't take focus on its own. How: This makes it focusable without adding it to the Tab order.
			>{ /* What: App Main Element. Why: Each page's content is the main landmark, and the skip link jumps here. How: This holds whichever page the address matches; its ID stays the plain word `main`, since the skip link's #main address names it as a navigation target. */ }


				<Suspense fallback={ null }>{ /* What: Page Suspense. Why: A page whose code hasn't loaded yet can't render. How: This waits for it, and since the router changes pages in a transition, the page before it stays on screen meanwhile, while the first page's code is loaded before the site renders at all, so its empty fallback never shows. */ }


					<Routes
						key={ curLocObj.pathname } // What: Routes Key. Why: A new key makes React mount the new page fresh instead of reusing the old one, so its entrance fade replays. How: The path changes on every change of page.

						location={ curLocObj }
					>{ /* What: Page Routes. Why: Only one page should render for any path. How: This renders the first route below whose path matches the current location. */ }


						<Route
							element={ <HomPagCom /> }
							path='/'
						/>{ /* What: Home Route. Why: The site's root address is its home page. How: This renders HomPagCom at the root path. */ }



						<Route
							element={ <LazPagCom rouPatStr='/articles' /> }
							path='/articles'
						/>{ /* What: Articles Route. Why: The help articles have their own page. How: This renders the Articles page at /articles. */ }



						<Route
							element={ <LazPagCom rouPatStr='/articles/:slug' /> }
							path='/articles/:slug'
						/>{ /* What: Article Route. Why: Each article has its own address. How: This renders the article page at /articles/ and the article's slug. */ }



						<Route
							element={ <LazPagCom rouPatStr='/about' /> }
							path='/about'
						/>{ /* What: About Route. Why: Who answers the questions has its own page. How: This renders the About page at /about. */ }



						<Route
							element={ <LazPagCom rouPatStr='/contact' /> }
							path='/contact'
						/>{ /* What: Contact Route. Why: The question form has its own page. How: This renders the Contact page at /contact. */ }



						<Route
							element={ <LazPagCom rouPatStr='*' /> }
							path='*'
						/>{ /* What: Not Found Route. Why: Every unknown address should land somewhere useful. How: This catch-all renders the 404 page for any path the routes above miss. */ }


					</Routes>


				</Suspense>


			</main>



			<SitFooCom
				pagLinArr={ PAG_LIN_ARR }
				sisLinArr={ SIS_LIN_ARR }
				tagLinStr={ SIT_TAG_STR }
				worEndStr={ WOR_END_STR }
			/>{ /* What: Site Footer Component. Why: Every page ends with the family's shared footer. How: This renders it below the page with this site's details. */ }


		</>


	);


}

// #endregion AppRooCom

// #endregion Components



// #region Exports

export { AppRooCom, preRouFun }; // What: Named Exports. Why: The site's entry point loads the first page's code, then mounts the root. How: This exports the loader and AppRooCom.

// #endregion Exports


