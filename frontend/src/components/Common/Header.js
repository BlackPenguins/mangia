import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, LoginDisplay } from '@blackpenguins/penguinore-common-ext';
import useAddRecipeModal from 'components/Settings/useAddRecipeModal';
import useImportRecipeModal from 'components/Settings/ImportRecipeModal';
import { Col, Row } from 'reactstrap';

import './Header.scss'

const DesktopHeader = () => {
	const authContext = useAuth();
	const navigate = useNavigate();

	const { modal: addModal, openModal: openAddModal } = useAddRecipeModal();
	const { modal: importModal, openModal: openImportModal } = useImportRecipeModal(null);

	const navigateTo = (to) => {
		navigate(to);
	};

	const importRecipe = () => {
		openImportModal();
	};

	const addRecipe = () => {
		openAddModal();
	};

	const links = (
		<ul>
			<li>
				<div className="nav-link" onClick={() => navigateTo('home')}>
					<span>Recipe Book</span>
				</div>
			</li>
			<li>
				<div className="nav-link" onClick={() => navigateTo('menu')}>
					<span>Menu</span>
				</div>
			</li>
			{authContext.isAdmin && (
				<>
					<li>
						<div className="nav-link" onClick={addRecipe}>
							<span>Add Recipe</span>
						</div>
					</li>
					<li>
						<div className="nav-link" onClick={importRecipe}>
							<span>Import Recipe</span>
						</div>
					</li>
				</>
			)}

			<li>
				<div className="nav-link" onClick={() => navigateTo('shoppingList')}>
					<span>Shopping List</span>
				</div>
			</li>

			{/* Hide until its fixed <li>
				<div className="nav-link" onClick={() => navigateTo('receipts')}>
					<span>Pricing</span>
				</div>
			</li> */}

			{authContext.isAdmin && (
				<li>
					<div className="nav-link" onClick={() => navigateTo('configuration/ingredients')}>
						<span>Config</span>
					</div>
				</li>
			)}
		</ul>
	);

	const headerClasses = ['header__top'];
	let title = 'Mangia!';

	if (window.location.host.indexOf('localhost') !== -1) {
		headerClasses.push('test-server');
		title = 'Mangia Test Server!';
	}

	return (
		<>
			{importModal}
			{addModal}
			<header className="header">
				<div className={headerClasses.join(' ')}>
					<div className="container">
						<Row>
							<Col lg={12} md={12}>
								<span className="header__top__left">{title}</span>
								<span className="header__top__right">
									<LoginDisplay />
								</span>
							</Col>
						</Row>
					</div>
				</div>
				<div className="container">
					<Row>
						<Col lg={12}>
							<nav className="header__menu">{links}</nav>
						</Col>
					</Row>
				</div>
			</header>
		</>
	);
};

export default DesktopHeader;
