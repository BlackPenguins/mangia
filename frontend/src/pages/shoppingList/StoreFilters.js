import { Store } from '@mui/icons-material';
import { ChevronRight } from 'react-feather';
import { Button } from 'reactstrap';

const StoreFilters = ({ stores, selectedStore, setSelectedStore, setCheckedForStore }) => {
	const handleLink = (store) => {
		setCheckedForStore([]);
		setSelectedStore(store);
	}
	
	return (
		<>
			<div className="stores-header">
				<div className="stores-title">
					<Store />
					<span>Stores</span>
				</div>
			</div>


			<div className="store-list">

				
				<StoreRow key="All" name="All" handleLink={handleLink} selectedStore={selectedStore} store={null}/>


				{stores &&
					stores.map((store) => {
						return (
							<StoreRow key={store.storeID} name={store.storeName} handleLink={handleLink} selectedStore={selectedStore} store={store}/>
						);
					})}
			</div>
		</>
	);
};

const StoreRow = ({name, description, handleLink, selectedStore, store}) => {
	
	const isSelected = selectedStore?.storeID == store?.storeID;
	const classes = ['store-row'];
	
	if( isSelected ) {
		classes.push('selected');
	}

	return (
		<button className={classes.join(' ')} onClick={() => handleLink(store)}>
			{isSelected && (
				<span className="store-radio selected-radio">✓</span>
			) || (
				<span className="store-radio" />
			)}

			<span className={`store-logo`}>
			</span>

			<span className="store-name">
				{name}
			</span>

			<ChevronRight className="store-arrow" />
		</button>
	)
}

export default StoreFilters;
