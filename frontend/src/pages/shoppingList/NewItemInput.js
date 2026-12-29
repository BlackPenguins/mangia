import { useRef, useState } from 'react';
import { PlusCircle } from 'react-feather';
import { Button, Col, Input, Row } from 'reactstrap';

export const NewItemInput = ({ tokenFromStorage, fetchShoppingListExtras, isWishlist }) => {
	const [value, setValue] = useState('');
	const inputRef = useRef(null);

	const onAddHandler = async () => {
		await fetch(`/api/shoppingListExtra`, {
			method: 'PUT',
			body: JSON.stringify({ name: value, isWishlist }),
			headers: {
				// This is required. NodeJS server won't know how to read it without it.
				'Content-Type': 'application/json',
				Authorization: `Bearer ${tokenFromStorage}`,
			},
		});

		setValue('');
		inputRef.current.focus();
		fetchShoppingListExtras();
	};

	return (
		<Row className="add-config-button">
			<Col lg={12}>
				<button onClick={onAddHandler}   className="build-shopping-button">
					<PlusCircle />
					<span>ADD ITEM</span>
				</button>
			</Col>

			<Col lg={12}>
					<Input
						enterKeyHint="done"
						innerRef={inputRef}
						className="editInput"
						id="edit-name"
						type="text"
						style={{'padding': '30px'}}
						onChange={(e) => {
							setValue(e.target.value);
						}}
						onKeyDown={(e) => {
							if (e.key === 'Enter' || e.key === 'done') {
								e.preventDefault();
								onAddHandler();
							}
						}}
						value={value}
					/>
			</Col>
		</Row>
	);
};

export default NewItemInput;
