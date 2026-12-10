


// #region Imports

import { ERR_MES_STR } from '../support/contact.ts'; // What: Error Message String. Why: A failed send has to put this message in the alert region. How: This is the error the page shows.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the result is announced and focus lands where it should. How: This asserts on what each check reads, such as the alert region.
import { opePagFun   } from '../support/states.ts';  // What: Open Page Function. Why: A page renders once its own code has loaded, which can be after the load event. How: This opens a page and waits until it has rendered.
import { senForFun   } from '../support/contact.ts'; // What: Send Form Function. Why: The focus and alert checks send the form themselves. How: This sends the form with the server's answer faked at a given status.
import { test        } from '@playwright/test';      // What: Test. Why: Each check is its own test. How: This declares them.

// #endregion Imports



/**
 * announce.spec.ts = Announce Spec
 *
 * @summary
 * Checks that the Contact form tells screen reader users what happened once
 * it's sent, in whichever engine the project runs. The error's alert region is
 * in the form and empty on load and holds the error after a failed send, which
 * also leaves focus on the send button, a sent question moves focus to the
 * thank-you's heading as it replaces the form, and its "Ask Another Question"
 * button moves focus back to the name field. Adapted from TechGeek.cards' own.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Use. Why: The thank-you's and the error's fades would otherwise still be running when the checks read them. How: This makes each page in this file match prefers-reduced-motion: reduce.



test( 'the alert region is in the form and empty on load, and focus stays put', async ( { page : curPagObj } ) => { // What: Empty Alert Test. Why: A live region added at the moment it speaks is often missed, and a first visit shouldn't move focus. How: This loads the Contact page and checks the form's alert region is there, empty, and that the name field isn't focused.


	await opePagFun( curPagObj, '/contact' ); // What: Contact Page Navigation. Why: The form lives on the Contact page. How: This loads it.

	await expect( curPagObj.getByRole( 'main' ).getByRole( 'alert' ) ).toHaveCount( 1 );             // What: One Alert Assertion. Why: The alert region has to be in the form from the first render. How: This checks exactly one alert region exists in the main content.
	await expect( curPagObj.getByRole( 'main' ).getByRole( 'alert' ) ).toBeEmpty();                  // What: Empty Alert Assertion. Why: Nothing has gone wrong yet. How: This checks the region holds no text.
	await expect( curPagObj.getByRole( 'main' ).getByLabel( 'Your first name' ) ).not.toBeFocused(); // What: Unmoved Focus Assertion. Why: A first visit shouldn't move focus to the form's first field. How: This checks the field isn't focused on load.


} );



test( 'a failed send puts the error in the alert region and keeps focus on the send button', async ( { page : curPagObj } ) => { // What: Failed Send Test. Why: Screen reader users have to hear that the question didn't go out, and the button's disabled spell while sending mustn't drop focus to the page. How: This sends the form against a 500, then checks the alert's text and the button's focus.


	await opePagFun( curPagObj, '/contact' ); // What: Contact Page Navigation. Why: The form lives on the Contact page. How: This loads it.

	await senForFun( curPagObj, 500 ); // What: Failed Send Call. Why: The error shows only after a failed send. How: This sends the form with the root's POST answered by a 500.

	await expect( curPagObj.getByRole( 'main' ).getByRole( 'alert' ) ).toHaveText( ERR_MES_STR ); // What: Error Alert Assertion. Why: The alert region announces the error. How: This checks it holds the error message.
	await expect( curPagObj.getByRole( 'button', { name : 'Send My Question' } ) ).toBeFocused(); // What: Send Focus Assertion. Why: Focus never falls to the page, so the visitor can try again from where they were. How: This checks the send button is the focused element once sending ends.


} );



test( 'a sent question moves focus to the thank-you, and asking another moves it to the name field', async ( { page : curPagObj } ) => { // What: Result Focus Test. Why: The focused send button disappears with the form, so focus has to land on what replaces it each way. How: This sends the form against a 200, checks the thank-you's heading holds focus, presses "Ask Another Question", and checks the name field does.


	await opePagFun( curPagObj, '/contact' ); // What: Contact Page Navigation. Why: The form lives on the Contact page. How: This loads it.

	await senForFun( curPagObj, 200 ); // What: Sent Send Call. Why: The thank-you shows only after a sent question. How: This sends the form with the root's POST answered by a 200.

	await expect( curPagObj.getByRole( 'heading', { name : 'Question sent!' } ) ).toBeFocused(); // What: Thank-You Focus Assertion. Why: Focus on the thank-you's heading announces it, and keeps focus from falling to the page. How: This checks the heading is the focused element.

	await curPagObj.getByRole( 'button', { name : 'Ask Another Question' } ).click(); // What: Ask Another Click Call. Why: The form comes back for another question. How: This presses "Ask Another Question".

	await expect( curPagObj.getByRole( 'main' ).getByLabel( 'Your first name' ) ).toBeFocused(); // What: Name Field Focus Assertion. Why: The visitor starts the next question at the first field. How: This checks the name field is focused.


} );


