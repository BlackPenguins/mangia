import { Link } from 'react-router-dom';
import Rating from '../Settings/Rating';
import './RecipeCard.scss';
// import { utcToZonedTime } from 'date-fns-tz';
import { differenceInDays, formatDistance } from 'date-fns';
import NewArrivalTag from './NewArrivalTag';
import { useThumbnailBackgroundStyle } from './RecipeRow';
import { TZDate } from '@date-fns/tz';
import { useMemo, useState } from 'react';
import { Heart, Tag } from 'react-feather';

const RecipeCard = ({ recipe, isMade, isSkipped, skipReason, isLeftovers, bottomButtons, isMenu }) => {
	let recipeName = '';

	if (recipe) {
		recipeName = recipe.Name;
	}

	const hideInformation = isSkipped || isLeftovers;

	const thumbnailStyle = useThumbnailBackgroundStyle(recipe, hideInformation);

	let thumbnail = (
		<>
			<div style={thumbnailStyle} className="thumbnail-container">
			</div>
		</>
	);

	if (recipe?.RecipeID && !hideInformation) {
		thumbnail = <Link to={`/recipe/${recipe?.RecipeID}`}>{thumbnail}</Link>;
	}

	const categoryClass = recipe?.Category?.toLowerCase();

	const classes = ['v-product', categoryClass];

	if (isMenu) {
		classes.push('menu');
	}

	const cardClasses = ["pb-4", "px-3", "card-bottom"];

	if( hideInformation ) {
		cardClasses.push("blank-menu");
	}

	const thumbnailClasses= ['img-prod'];

	if( isMade || isLeftovers || isSkipped ) {
		thumbnailClasses.push('made');
	}

	return (
		<div className={classes.join(' ')}>
			{!hideInformation && <NewArrivalTag recipe={recipe} />}
			<span className={thumbnailClasses.join(' ')}>
				<StatusPill isSkipped={isSkipped} skipReason={skipReason} recipe={recipe} isMade={isMade} isLeftovers={isLeftovers} />
				{!hideInformation && <Rating size="30" rating={recipe?.Rating} />}
				{thumbnail}
			</span>

			<div className={cardClasses.join(" ")}>
				<h3 className={`category-label ${categoryClass}`}>
					<span className='recipe-name'>{recipeName}</span>
				</h3>
				<DaysAgo label="Last Made:" lastMade={recipe?.lastmade} recentDayThreshold={21} />
				<div className="d-flex">
					<div className="pricing">
						<p className="price">
							{/* <span className="mr-2 price-dc">{recipe?.Description}</span> */}
						</p>
					</div>
				</div>

				{recipe?.tags.length > 0 && (
					<div className="tag-container">
						{recipe?.tags.map((tag, index) => {
							return <TagDisplay key={index} tag={tag}/>
						})}
					</div>
				)}

				<div className="bottom-area d-flex px-3">
					<div className="m-auto d-flex">{bottomButtons}</div>
				</div>
			</div>
		</div>
	);
};

export const TagDisplay = ( { tag }) => {
	return (
		<span className="tag-box-1 recipe">
			<span className="tag-name-1"><Tag size={21}/>{tag.Name}</span>
		</span>
	)
}

export const useThumbnailImage = (recipe, hideInformation) => {
	const [thumbnailError, setThumbnailError] = useState(false);
	
	// Avoid a use effect, a memo instead will change the underlying final object
	// And if we want something upstream to trigger something to happen to this thumb, like an error, we can pass
	// it a state that it can set to true, and this memo will listen for that and react accordingly
	const thumbnail = useMemo( () => {

		// Something upstream trigger an error with this thumb
		if( thumbnailError ) {
			return '/images/no-thumb.png';
		}

		if( !hideInformation && recipe?.thumbnails ) {
			const thumbnailFileName = recipe?.thumbnails.find( s => s.IsPrimary === 1)?.FileName;
			if( thumbnailFileName ) {
				// eslint-disable-next-line no-undef
				return `http://${process.env.REACT_APP_HOST_NAME}:6200/thumbs/${thumbnailFileName}`;
			}
		}

		// Recipe has no thumb, or information is hidden (leftovers, skipped)
		return '/images/no-thumb.png';
	}, [recipe, thumbnailError, hideInformation]);

	return [thumbnail, setThumbnailError];
};

export const DaysAgo = ({ label, lastMade, recentDayThreshold }) => {
	if (!lastMade) {
		return null;
	}

	const lastMadeDateUTC = new Date(lastMade);

	const lastMadeDate = new TZDate(lastMadeDateUTC, 'America/New_York');

	const days = formatDistance(lastMadeDate, new Date(), { addSuffix: true });
	const dayCount = differenceInDays(lastMadeDate, new Date());
	const classes = ['last-made'];

	if (Math.abs(dayCount) <= recentDayThreshold) {
		// Warn with red if in last 3 weeks
		classes.push('recent');
	}

	return (
		<div className={classes.join(' ')}>
			{label} {days}
		</div>
	);
};


const StatusPill = ({ isSkipped, skipReason, recipe, isMade, isLeftovers }) => {
	const layerClasses = ['status-pill'];

	if (isSkipped) {
		layerClasses.push('skipped');
	} else if (isMade) {
		layerClasses.push('made');
	} else if (isLeftovers) {
		layerClasses.push('leftovers');
	} else if (!recipe) {
		layerClasses.push('available');
	} else {
		layerClasses.push('on-menu');
	}

	let statusText = null;
	if (isSkipped) {
		statusText = skipReason || 'SKIPPED';
	} else if (!recipe) {
		// No recipe yet
		statusText = 'AVAILABLE';
	} else if (isMade) {
		// No recipe yet
		statusText = 'MADE';
	} else if (isLeftovers) {
		// No recipe yet
		statusText = 'LEFTOVERS';
	}

	return (
		<>
			<div className={layerClasses.join(' ')}>
				<div className="status-overlay-background" />
				<span className="status-overlay-label">{statusText}</span>
			</div>
		</>
	);
};

export default RecipeCard;
