import { Eye, Tag } from 'react-feather';
import { FormGroup, Input, Label } from 'reactstrap';

const ShoppingListControls = ({ showCheckedItems, setShowCheckedItems, showPrices, setShowPrices }) => {
	return (

		<section className="shopping-options">

			<label className="shopping-option">
				<input type="checkbox" onChange={() => {
					setShowCheckedItems(!showCheckedItems);
				}}/>

				<span className="fake-switch">
					<span />
				</span>

				<Eye />

				<div>
					<strong>Show Checked Items</strong>
					<span>Show items that have already been checked off</span>
				</div>
			</label>


			<label className="shopping-option">
				<input type="checkbox" onChange={() => {
						setShowPrices(!showPrices);
					}}/>

				<span className="fake-switch">
					<span />
				</span>

				<Tag />

				<div>
					<strong>Show Prices</strong>
					<span>See prices at various stores (if available)</span>
				</div>
			</label>

		</section>
	);
};

export default ShoppingListControls;
