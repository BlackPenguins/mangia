
import './AboutPage.scss';
import '../components/Common/Common.scss';

export const LATEST_VERSION = "8";
export const LATEST_VERSION_DATE = "Dec 29, 2026";

const AboutPage = () => {
	return (
		<section className="hero">
			<div className="section-title">
				<h2>Change Log</h2>
			</div>
			<div className="container">
				
				<div className='change-log'>
					<h3>Version 8 (12/29/2026)</h3>
					<ul>
						<li>UI redesign with ChatGPT. Showed it my old UI and asked for a &quot;modern upgrade&quot; and CSS. This is a personal project and I&apos;m not spending money on a graphic designer, otherwise I&apos;m against AI in programming.</li>
					</ul>
					<h3>Version 7 (06/28/2026)</h3>
					<ul>
						<li>Add support for decimals in the unit (oz.) and in the quantity (14.5)</li>
						<li>Highlight the quantity and unit in the ingredients on Recipe Details, so we know what is being counted in the shopping list</li> 
						<li>Renamed appetizer to party treats</li> 
						<li>Added drinks category</li> 
						<li>Bug Fix: Adding tags</li> 
						<li>Tags are not full width, have tag icons, are green and not yellow.</li> 
						<li>Tags are used in the search</li> 
						<li>Show tags in recipe cards (search, menu)</li> 
					</ul>
					<h3>Version 6 (06/14/2026)</h3>
					<ul>
						<li>Bug Fix: Adding extra menu items in the menu page.</li>
						<li>Headers are bold in shopping list.</li> 
						<li>Use the longest ingredient when auto-tagging. Choose &apos;butter&apos; over &apos;salt&apos; for &apos;unsalted butter&apos;</li>
						<li>Security upgrades! Added fail2ban. Moved the SSH port from 22. Removed 22 from my router port foward. Blocked 22 from the SSHD config.</li>
					</ul>
					<h3>Version 5 (06/07/2026)</h3>
					<ul>
						<li>Rebuilt the ingredient quantity parsing system with regex and tokens. Handles whole units better. Added unit tests.</li>
						<li>Added support for summation of weight units.</li>
						<li>Recipe book is in random order at start. Once searching it is alphabetic order.</li>
						<li>Add a default step group for new recipes</li>
						<li>Add a default &apos;Dinner&apos; category for new recipes and imported recipes</li>
						<li>Case insenstive auto-tag</li>
						<li>Bug-fix: Year 1970 in Extra Item Menu</li>
						<li>Hide pricing section until its fixed</li>
						<li>Added support for grams and kilograms</li>
						<li>Improving the URL unfurling in slack</li>
						<li>Improved the importer with mix of grouped instructions and single instructions</li>
						<li>Importing in progress status</li>
						<li>Better sanitizing of HTML entities in ingredients and steps of imported recipes</li>
						<li>The STEP table is not used anymore - removed the references to it.</li>
					</ul>
					<h3>Version 4 (04/26/2026)</h3>
					<ul>
						<li>Improved the import process</li>
						<li>Auto-tag on new ingredients</li>
					</ul>
					<h3>Version 3 (04/18/2026)</h3>
					<ul>
						<li>Switching to Firefox version format</li>
						<li>Add thumbs up, thumbs down, heart rating system</li>
						<li>Exclude dislikes from the algorithm</li>
						<li>Show Daily Notes at the top of Recipe Details page</li>
						<li>Default no &quot;steps&quot; header to &quot;Steps&quot;</li>
						<li>Hide History title if there is none</li>
						<li>Hiding shopping list departments and the unchecked count now take into account the out of stocks items</li>
						<li>Out of stock items are light grey and button is on the far right</li>
					</ul>
					<h3>Version 2.10 (04/12/2026)</h3>
					<ul>
						<li>Added Store Mode, does not work for Non-Menu yet (links to a different table for non tags)</li>
					</ul>
					<h3>Version 2.9 (03/06/2026)</h3>
					<ul>
						<li>Added linked recipes</li>
						<li>Added swap button to shopping lists</li>
						<li>Changed daily notes from yellow to green in menu</li>
						<li>Fixed bug where the thumbnail of menu would not change when using skip or leftovers</li>
					</ul>
					<h3>Version 2.8.3 (03/06/2026)</h3>
					<ul>
						<li>Lint fixes</li>
					</ul>
					<h3>Version 2.8 (02/23/2026)</h3>
					<ul>
						<li>Improving mobile design</li>
					</ul>

					<h3>Version 2.7 (02/22/2026)</h3>
					<ul>
						<li>Fixed broken histories with no single dates or weeks</li>
						<li>Include &quot;None&quot; category in Uncategorized filter</li>
						<li>Don&apos;t show blank histories</li>
						<li>Add support for ¾ amount</li>
						<li>Handle a menu item that has their recipe deleted - don&apos;t hide the entire day in the menu</li>
						<li>Paginated ingredients page to 20 results per page</li>
						<li>Added support for webp thumbnails</li>
					</ul>

					<h3>Version 2.6 (02/15/2026)</h3>
					<ul>
						<li>Display number of linked recipes to delete button of ingredient tags</li>
						<li>Show the history of extra items as the &quot;Week of...&quot;</li>
						<li>Added Audit test board</li>
						<li>Tweaked algorithm weights from 1.4 to 10 for aged recipes</li>
						<li>Added uncategorized category</li>
						<li>Marked Uncategorized red in preview and edit pages</li>
						
					</ul>

					<h3>Version 2.5 (02/08/2026)</h3>
					<ul>
						<li>Fixed images from imported recipes not being the primary image</li>
						<li>Added thumbnails to the Audit tab</li>
						<li>Fixed thumbnails not updating in menu or page changes</li>
						<li>Aligned the thumbnails with no-thumb in the recipe lists</li>
						
					</ul>
					<h3>Version 2.4 (12/30/2025)</h3>
					<ul>
						<li>Add support for &quot;c.&quot; for cups</li>
						<li>Clickable thumbnail</li>
						<li>Fix trim bug with recipe search</li>
						<li>Divided up the primary thumbnail (low-res) vs the other thumbnails (hi-res)</li>
						
					</ul>
					<h3>Version 2.3 (11/25/2025)</h3>
					<ul>
						<li>Added step groups</li>
						<li>Fixed import for existing recipe</li>
						<li>Fixed thumbnail download</li>
						<li>Import with step groups</li>
						<li>Added the wake lock (requires https to work)</li>
						<li>Added submit on enter for mobile inputs (enterKeyHint)</li>
						<li>Auto-focus on modal opens</li>
					</ul>
					<h3>Version 2.2 (11/11/2025)</h3>
					<ul>
						<li>Clicking config redirects to ingredients tab</li>
						<li>Checking list item updates the count</li>
						<li>Mobile has numeric pad for price inputs</li>
						<li>Hide recipe names that are skipped or leftovers in swap modal</li>
						<li>When switching categories re-search with the current keyword</li>
					</ul>
					<h3>Version 1.12</h3>
					<ul>
						<li>Improved importing of recipes</li>
						<li>Save the image of the recipe import</li>
						<li>Delete button for mobile</li>
						<li>Default category is All</li>
						<li>Add emojis to headers</li>
						<li>Added totals to shopping lists</li>
					</ul>
					<h3>Version 1.11</h3>
					<ul>
						<li>Added support for emojis in inputs</li>
						<li>Added wishlist to shopping list (red)</li>
						<li>Added recipe names to shopping list</li>
						<li>Added this About page</li>
						<li>Better mobile support of Fridge, Menu</li>
						<li>Bug Fix: Don&apos;t display blank notes in Details</li>
						<li>Keep the focus after entering a shopping item</li>
						<li>Use ENTER key to enter the shopping item</li>
						<li>Ability to edit shopping items</li>
					</ul>
				</div>

			</div>
		</section>
	);
};

export default AboutPage;
