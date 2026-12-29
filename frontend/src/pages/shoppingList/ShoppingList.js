import { useToast } from 'context/toast-context';
import { useCallback, useEffect, useState } from 'react';
import { Col, Row } from 'reactstrap';

import './ShoppingList.scss';
import ShoppingListControls from './ShoppingListControls';
import ShoppingListTable from './ShoppingListItemTable';
import StoreFilters from './StoreFilters';
import { useAuth } from '@blackpenguins/penguinore-common-ext';
import ShoppingListExtra from './ShoppingListExtra';
import { PlusCircle } from 'react-feather';

const ShoppingList = () => {
    const authContext = useAuth();
    const tokenFromStorage = authContext.tokenFromStorage;

    const [shoppingListItems, setShoppingListItems] = useState(null);
    const [stores, setStores] = useState(null);
    
    const updateShoppingListWithServerData = useCallback((data) => {
        setShoppingListItems(data.departments);
        setStores(data.stores);
    }, []);

    const fetchShoppingList = useCallback(async () => {
        const response = await fetch(`/api/shoppingListItem`, {
            method: 'GET',
            headers: {
                // This is required. NodeJS server won't know how to read it without it.
                'Content-Type': 'application/json',
                Authorization: `Bearer ${tokenFromStorage}`,
            },
        });
        const data = await response.json();
        updateShoppingListWithServerData(data);
    }, [tokenFromStorage, updateShoppingListWithServerData]);

    useEffect(() => {
        fetchShoppingList();
    }, [fetchShoppingList]);

    const showToast = useToast();

    const buildShoppingList = useCallback(async () => {
        await fetch(`/api/shoppingListItem/build`, {
            method: 'POST',
            headers: {
                // This is required. NodeJS server won't know how to read it without it.
                'Content-Type': 'application/json',
                Authorization: `Bearer ${tokenFromStorage}`,
            },
        });
        fetchShoppingList();
        showToast('Shopping List', 'Shopping list has been rebuilt.');
    }, [fetchShoppingList, showToast, tokenFromStorage]);

    const markIngredientAvailabilityHandler = async (ingredientTagID, storeID, isAvailable) => {
        await fetch(`/api/ingredientAvailability`, {
            method: 'PUT',
            body: JSON.stringify({
                storeID,
                ingredientTagID,
                isAvailable: isAvailable ? 1 : 0,
            }),
            headers: {
                // This is required. NodeJS server won't know how to read it without it.
                'Content-Type': 'application/json',
                Authorization: `Bearer ${tokenFromStorage}`,
            },
        });
    };

    const [selectedStore, setSelectedStore] = useState(null);
    const [showCheckedItems, setShowCheckedItems] = useState(false);
    const [showPrices, setShowPrices] = useState(false);
    const [checkedForStore, setCheckedForStore] = useState([]);

    const totalUncheckedShoppingItems = shoppingListItems?.flatMap( i => i.ingredients).filter(s => !isIngredientChecked(s, checkedForStore)).length || 0;
    
    return (
        <section className="hero">

            <div className="section-title">
                <h2>Shopping List  ({totalUncheckedShoppingItems})</h2>
            </div>

             <main className="container shopping-content">

                {authContext.isAdmin && (
                    <button onClick={buildShoppingList}  className="build-shopping-button">
                        <PlusCircle />
                        <span>BUILD SHOPPING LIST</span>
                    </button>
                )}

                <Row>
                    <Col lg={3}>

                        <div className="hero__categories stores-card">
                            <StoreFilters stores={stores} selectedStore={selectedStore} setSelectedStore={setSelectedStore} setCheckedForStore={setCheckedForStore} />
                            <ShoppingListControls
                                showCheckedItems={showCheckedItems}
                                setShowCheckedItems={setShowCheckedItems}
                                showPrices={showPrices}
                                setShowPrices={setShowPrices}
                            />
                        </div>
                    </Col>
                    <Col lg={9}>
                        <ShoppingListTable
                            showCheckedItems={showCheckedItems}
                            showPrices={showPrices}
                            shoppingListItems={shoppingListItems}
                            stores={stores}
                            tokenFromStorage={tokenFromStorage}
                            selectedStore={selectedStore}
                            updateShoppingListWithServerData={updateShoppingListWithServerData}
                            checkedForStore={checkedForStore}
                            setCheckedForStore={setCheckedForStore}
                            markIngredientAvailabilityHandler={markIngredientAvailabilityHandler}
                        />
                        <ShoppingListExtra showCheckedItems={showCheckedItems}/>
                    </Col>
                </Row>
            </main>
        </section>
    );
};

export const isIngredientChecked = ( ingredient, checkedForStore) => {
    return ingredient.isChecked === 1 || checkedForStore.includes(ingredient.ingredientTagID);
}


export default ShoppingList;
