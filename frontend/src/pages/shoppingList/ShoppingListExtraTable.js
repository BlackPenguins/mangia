import { Col, Row } from 'reactstrap';
import ShoppingListExtraTableRow from './ShoppingListExtraTableRow';
import NewItemInput from './NewItemInput';
import { useAuth } from '@blackpenguins/penguinore-common-ext';
import { useMemo } from 'react';
import { List } from 'react-feather';
import { FormatListBulleted, ListAlt, ListAltOutlined, ListAltRounded, ListAltSharp, ListAltTwoTone, ListRounded, ListSharp, ViewList, ViewListOutlined, ViewListRounded } from '@mui/icons-material';
import { ListItemButton } from '@mui/material';

const ShoppingListExtraTable = ({ rows, showCheckedItems, isWishlist, fetch, handleSwapButton }) => {
	const authContext = useAuth();
	const tokenFromStorage = authContext.tokenFromStorage;


	const classes = [];
	let title;

	if( isWishlist ) {
		classes.push('wish-list');
		title = 'Wish List';
	} else {
		classes.push('non-menu');
		title = 'Non-Menu Items';
	}

	const totalUnchecked = useMemo(
		() => rows?.filter( s => s.IsChecked === 0 ).length ?? 0
	,[rows]);


	return (
		<div className={classes.join(' ')}>
			{authContext.isAdmin && <NewItemInput tokenFromStorage={tokenFromStorage} fetchShoppingListExtras={fetch} isWishlist={isWishlist} />}
			<div className='shopping-list-section container'>
				<div className='shopping-list'>
					<Row className='shopping-list-header'>
						<div>
							<ViewListRounded/> 
							<span>{title} ({totalUnchecked})</span>
						</div>
					</Row>
					{rows && rows.map((item) => {
						return <ShoppingListExtraTableRow key={item.ShoppingListExtraID} item={item} showCheckedItems={showCheckedItems} tokenFromStorage={tokenFromStorage} fetchShoppingListExtras={fetch} handleSwapButton={handleSwapButton} />;
					})}
				</div>
			</div>
		</div>
	);
};

export default ShoppingListExtraTable;
