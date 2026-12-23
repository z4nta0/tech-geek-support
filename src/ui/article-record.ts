


/**
 * article-record.ts = Article Record
 *
 * @summary
 * The shape of an article's details: everything the site shows about an
 * article apart from its body. It sits in a file of its own because both the
 * site's catalog and the scripts that run in Node read it, and the catalog
 * gathers its articles through Vite, which Node code can't load.
 *
 * Sections:
 *  - Types
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type ArtRecTyp = { // What: Article Record Type. Why: Every list, page, and script that names an article reads the same fields. How: This types an article's details, without its body.


	ideStr : string,   // What: Identifier String. Why: An article's address is its folder's name. How: This is that name.
	minNum : number,   // What: Minutes Number. Why: Each article shows its reading time. How: This is the estimate in whole minutes.
	pubStr : string,   // What: Published String. Why: Articles are dated and listed newest first. How: This is the published date as year, month, and day.
	sumStr : string,   // What: Summary String. Why: Cards, search listings, and link previews describe the article. How: This is its summary.
	titStr : string,   // What: Title String. Why: The article is named everywhere by its title. How: This is that title.
	topArr : string[], // What: Topic Array. Why: An article can cover more than one topic, and it's listed under each. How: This holds the topics' identifiers, its main topic first.
	updStr : string    // What: Updated String. Why: A revised article says when it last changed. How: This is that date, or empty when it was never revised.


};

// #endregion Types



// #region Exports

export type { ArtRecTyp }; // What: Named Export. Why: The article's shape is shared by the site and the scripts. How: This exports the type.

// #endregion Exports


