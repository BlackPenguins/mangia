import { useState } from 'react';
import { BarChart, BookOpen, Calendar, ChevronRight, ChevronsRight, LogOut, Menu, Package, PlusCircle, Settings, ShoppingCart, Tag, Tool, Upload, X } from 'react-feather';
import { useNavigate } from 'react-router-dom';
import { useAuth, LoginDisplay } from '@blackpenguins/penguinore-common-ext';
import useAddRecipeModal from 'components/Settings/useAddRecipeModal';
import useImportRecipeModal from 'components/Settings/ImportRecipeModal';
import { Col, Row } from 'reactstrap';

import './MobileNavigation.scss'
import { MoreHoriz, StickyNote2 } from '@mui/icons-material';

const MobileNavigation = () => {
	const authContext = useAuth();
	const navigate = useNavigate();

	const { modal: addModal, openModal: openAddModal } = useAddRecipeModal();
	const { modal: importModal, openModal: openImportModal } = useImportRecipeModal(null);

	const [showMore, setShowMore] = useState(false);

	const navigateToAndClose = (to) => {
		navigate(to);
		setShowMore(false);
	};

	const importRecipe = () => {
		openImportModal();
		setShowMore(false);
	};

	const addRecipe = () => {
		openAddModal();
		setShowMore(false);
	};


	return (
		<>
			{importModal}
			{addModal}
			<nav className="bottom-nav">
				<button className={location.pathname === "/menu" ? "active" : ""} onClick={() => navigate('menu')}>
					<Calendar />
					<span>Menu</span>
				</button>

				<button className={location.pathname === "/home" ? "active" : ""} onClick={() => navigate('home')}>
					<BookOpen />
					<span>Recipes</span>
				</button>

				<button className={location.pathname === "/shoppingList" ? "active" : ""} onClick={() => navigate('shoppingList')}>
					<ShoppingCart />
					<span>List</span>
				</button>

				<button onClick={() => setShowMore(true)}>
					<MoreHoriz/>
					<span>More</span>
				</button>
			</nav>

			{showMore && (
				<>
					<div
						className="more-backdrop"
						onClick={() => setShowMore(false)}
					/>

					<div className="more-menu">
						<div className="more-menu-header">
							
							<div className="humberger__menu__logo">MANGIA!</div>
							<button onClick={() => setShowMore(false)}>
								<X />
							</button>
						</div>

						{authContext.isAdmin && (
							<>
								<button className="more-menu-item" onClick={addRecipe}>
									<PlusCircle />
									<span>Add Recipe</span>
									<ChevronRight/>
								</button>
								<button className="more-menu-item" onClick={importRecipe}>
									<Upload />
									<span>Import Recipe</span>
									<ChevronRight/>
								</button>
								<button className="more-menu-item" onClick={() => navigateToAndClose('configuration/ingredients')}>
									<Tool />
									<span>Config</span>
									<ChevronRight/>
								</button>
							</>
						)}

						<button className="more-menu-item">
							{/* <LogOut/>
							<span>Logout</span> */}
							<LoginDisplay onLoginHandler={() =>  setShowMore(false)}/>
						</button>

    				</div>
				</>
			)}
		</>
	);
};

export default MobileNavigation;
