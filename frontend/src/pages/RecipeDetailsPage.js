import { useCallback, useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import './RecipeDetailsPage.scss';
import '../components/Common/Common.scss';
import { Button, Card, CardBody, CardHeader, Col, Container, Row } from 'reactstrap';
import Rating from '../components/Settings/Rating';
import { formatDistance } from 'date-fns';
import { BookOpen, Edit, List, Tag, Thermometer, Trash2 } from 'react-feather';
import useWakeLock from '../components/Common/useWakeLock';
import LoadingText from '../components/Common/LoadingText';
import { ThumbnailPreview } from './edit/RecipeEditPage';
import NewArrivalTag from 'components/Recipes/NewArrivalTag';
import MenuContext from 'authentication/menu-context';
import { useAuth, useBetterModal } from '@blackpenguins/penguinore-common-ext';
import { useThumbnailBackgroundStyle } from 'components/Recipes/RecipeRow';
import { TZDate } from '@date-fns/tz';
import { AcUnit, CalendarMonth, CalendarMonthOutlined, ChevronRight, HourglassBottom, Image, LocalGroceryStore, MenuBook, Restaurant, WbTwilight } from '@mui/icons-material';

const RecipeDetailsPage = () => {
    // Keep screen alive on mobile phones on this page
    useWakeLock();

    const params = useParams();
    const recipeID = params.recipeID;
    const [recipe, setRecipe] = useState(null);
    const [book, setBook] = useState(null);

    const fetchRecipe = useCallback(async () => {
        if (recipeID) {
            const response = await fetch(`/api/recipes/${recipeID}`);
            const data = await response.json();
            setRecipe(data);

            if (data.BookID) {
                const response = await fetch(`/api/books/${data.BookID}`);
                const bookData = await response.json();
                setBook(bookData);
            }
        }
    }, [recipeID]);

    useEffect(() => {
        fetchRecipe();
    }, [fetchRecipe]);

    if (recipe === null) {
        return (
            <div className="container">
                <LoadingText text="Loading recipe" />
            </div>
        );
    } else {
        return (
            <section className="hero mangia-recipe-details">
                <RecipeTitle recipe={recipe} />
                <div className="recipe-details-container">
                    <Container fluid>
                        <Row className="mx-0">
                            <Col lg={4}>
                                <HeaderImage recipe={recipe} />
                            </Col>
                            <Col lg={8}>
                                <MetadataBar recipe={recipe} book={book} />
                            </Col>
                        </Row>
                    </Container>


                    <main className="recipe-content">
                        <Ingredients ingredients={recipe?.ingredients}/>
                        <Steps stepGroups={recipe.stepGroups}/>
                        <Notes notes={recipe?.Notes}/>
                        <Row className="recipe-extra-sections">
                            <History history={recipe?.history}/>
                            <RelatedRecipes links={recipe?.links}/>
                        </Row>
                        <Thumbnails thumbnails={recipe.thumbnails}/>
                    </main>

                    <Controls recipe={recipe} />
                </div>
            </section>
        );
    }
};

const Ingredients = ( {ingredients} ) => {
    return (
        <section>
            <Card className="recipe-extra-card">
                <CardHeader className="recipe-extra-header">
                    <div className="section-title-2">
                        <LocalGroceryStore />
                        <h2>Ingredients</h2>
                    </div>
                </CardHeader>


                <CardBody className="ingredients-list">
                    {ingredients.map((ingredient) => {

                        const classes= ['ingredient-row-2'];

                        if (ingredient.tagID != null) {
                            classes.push('tagged');
                        }

                        if( ingredient?.isMissingUnits === true ) {
                            classes.push('missing-units-2');
                        }

                        return (
                            <label
                                className={classes.join(' ')}
                                key={ingredient.name}
                            >
                                <span className="ingredient-quantity">
                                    {ingredient.quantity} {ingredient.unit}
                                </span>

                                <span className="ingredient-name">
                                    {ingredient.ingredient}
                                </span>
                            </label>
                        );
                })}
                </CardBody>
            </Card>
        </section>
    );
}

const Steps = ( {stepGroups} ) => {
    return stepGroups.map((stepGroup) => {
        const steps = stepGroup?.steps?.split("\n").filter( s => !!s);
        const totalSteps = steps?.length || 0;

        return (
            <section key={stepGroup.id}>
                <Card className="recipe-extra-card">
                    <CardHeader className="recipe-extra-header">
                        <div className="section-title-2">
                            <List />
                            <h2>{stepGroup.header || "Steps"}</h2>
                            
                        </div>
                        <span className="steps-count">
                            {totalSteps} steps
                        </span>
                    </CardHeader>

                    <CardBody>
                        <div className="steps-list">
                            {steps?.map((step, stepNumber) => (
                                <div className="step-row" key={stepNumber}>
                                    <span className="step-number">
                                        {stepNumber + 1}
                                    </span>
                                    <p>{step}</p>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>
            </section>
        );
    })
}

const Notes = ( {notes} ) => {
    const noteLines = notes?.split('\n').filter( n => !!n);

    if( !noteLines || noteLines.length == 0 ) {
        return null;
    }

    return (
        <section>
                <Card className="recipe-extra-card">
                    <CardHeader className="recipe-extra-header">
                        <div className="section-title-2">
                            <List />
                            <h2>Notes</h2>
                        </div>
                        <span className="steps-count">
                            {noteLines?.length} notes
                        </span>
                    </CardHeader>

                    <CardBody>
                        <div className="steps-list">
                            {noteLines.map((note, index) => (
                                <div className="step-row" key={index}>
                                    <span>
                                        <ChevronRight/>
                                    </span>
                                    <p>{note}</p>
                                </div>
                            ))}
                        </div>
                </CardBody>
            </Card>
        </section>
    )
}

const History = ( {history} ) => {
    return (
        <Col md="6">
            <Card className="recipe-extra-card">
                <CardHeader className="recipe-extra-header">
                    <div className="section-title-2">
                        <CalendarMonthOutlined />
                        <h2>Made History</h2>
                    </div>
                </CardHeader>

                <CardBody className="history-list">
                    {!history || history.length === 0 &&  (
                        <div className="history-item">
                            <div className="history-dot"/>
                            <div>
                                <strong>None</strong>
                            </div>
                        </div>
                    )}

                    {history &&
                        history.map((historyItem) => {
                            let date;
                            if( historyItem.hasNoDate) {
                                date = `Week of ${historyItem.date}`;
                            } else {
                                date = historyItem.date;
                            }
                            const classes = ['history-item'];

                            if( !historyItem.IsMade ) {
                                classes.push('not-made');
                            }

                            return (
                                <div key={date} className={classes.join(" ")}>
                                    <div className="history-dot"/>
                                    <div>
                                        <strong>{date}</strong>
                                        <span>{historyItem.IsMade ? "Made" : "Planned"}</span>
                                    </div>
                                </div>
                            );
                        }
                    )}
                </CardBody>
            </Card>
        </Col>
    )
}

const RelatedRecipes = ( {links} ) => {
    return (
        <Col md="6">
            <Card className="recipe-extra-card">
                <CardHeader className="recipe-extra-header">
                    <div className="section-title-2">
                        <BookOpen />
                        <h2>Related Recipes</h2>
                    </div>
                </CardHeader>

                <CardBody className="related-recipes">
                    {!links || links.length === 0 &&  (
                        <a href="#" className="related-recipe">
                            <span>None</span>
                        </a>
                    )}

                    {links &&
                        links.map((link) => {
                            return (
                                <a key={link.recipeID} href={`/recipe/${link.recipeID}`} className="related-recipe">
                                    <span>{link.name}</span>
                                    <ChevronRight />
                                </a>
                            );
                        }
                    )}
                </CardBody>
            </Card>
        </Col>
    );
}

const Thumbnails = ( {thumbnails} ) => {
    const thumbnailsFiltered = thumbnails.filter( t => t.IsPrimary !== 1);

    if( !thumbnailsFiltered || thumbnailsFiltered.length === 0 ) {
        return null;
    }

    return (
        <section>
            <Card className="recipe-extra-card">
                <CardHeader className="recipe-extra-header">
                    <div className="section-title-2">
                        <Image />
                        <h2>Thumbnails</h2>
                    </div>
                    <span className="steps-count">
                        {thumbnailsFiltered.length} images
                    </span>
                </CardHeader>

                <CardBody>
                    <div className="steps-list">
                        {thumbnailsFiltered.map((thumbnail) => {
                            return <ThumbnailPreview key={thumbnail.ThumbnailID} thumbnail={thumbnail} canEdit={false} />;
                        })}
                    </div>
                </CardBody>
            </Card>
        </section>
    )
}

const RecipeTitle = ({ recipe }) => {
    const menuContext = useContext(MenuContext);
    const recipeID = recipe.RecipeID;

    const nameClasses = ['section-title'];

    if (!recipe?.IsActive) {
        nameClasses.push('hidden');
    }

    const isMenuRecipe = menuContext.isMenuRecipeHandler(recipeID);

    return (
        <>
            <div className={nameClasses.join(' ')}>
                <MenuButton isMenuRecipe={isMenuRecipe} label="Prev" action={() => menuContext.redirectToPreviousRecipeHandler(recipeID)} />
                <span className="desktop">
                    <h2>{recipe.Name}</h2>
                </span>
                <span className="mobile">
                    <h2>{recipe.Name}</h2>
                </span>
                <MenuButton isMenuRecipe={isMenuRecipe} label="Next" action={() => menuContext.redirectToNextRecipeHandler(recipeID)} />
            </div>

            <MenuAnnouncements menuContext={menuContext} recipeID={recipeID}/>
        </>
    );
};

const MenuAnnouncements = ({menuContext, recipeID}) => {
    const isMenuRecipe = menuContext.isMenuRecipeHandler(recipeID);
    const currentMenu = menuContext.getCurrentMenu(recipeID);
    const dailyNotes = currentMenu?.dailyNotes;

    if( !isMenuRecipe || !dailyNotes) {
        return null;
    }

    return (
        <div className='menu-announcements daily-notes'>
            <div className="title">Daily Notes</div>
            <div className="content">{dailyNotes}</div>
        </div>
    )

}
const MenuButton = ({ isMenuRecipe, label, isMobile, action }) => {
    if (!isMenuRecipe) {
        return null;
    }

    const classes = ["mangia-btn", "muted recipe-menu-button"];

    if( isMobile ) {
        classes.push("mobile");
    } else {
        classes.push("desktop");
    }

    return (
        <Button className={classes.join(" ")} onClick={action}>
            <span>{label}</span>
        </Button>
    );
};

const MetadataBar = ( {recipe, book} )=> {
    const lastMadeDateUTC = new Date(recipe.lastmade);

    const lastMadeDate = new TZDate(lastMadeDateUTC, 'America/New_York');

    const days = formatDistance(lastMadeDate, new Date(), { addSuffix: true });

    const recipeTags = recipe?.tags;

    const bookDetails = book && `${book.Name} (Page ${recipe.Page})` || "---";
    const preheatDetails = recipe.Preheat && `${recipe.Preheat}°F` || "---";
    const prepDetails = recipe.DayPrep || "---";
    const defrostDetails = recipe.Defrost || "---";
    const prepTimeDetails = recipe.PrepTime || "---";

    return (
         <Row className="recipe-metadata">

            <Col xs="6" md="4" className="recipe-info-item">
                <CalendarMonth />
                <div>
                    <strong>Last Made</strong>
                    <span>{days}</span>
                </div>
            </Col>

            <Col xs="6" md="4" className="recipe-info-item">
                <MenuBook />
                <div>
                    <strong>Book</strong>
                    <span>{bookDetails}</span>
                </div>
            </Col>

            <Col xs="6" md="4" className="recipe-info-item">
                <WbTwilight />
                <div>
                    <strong>Preparation</strong>
                    <span>{prepDetails}</span>
                </div>
            </Col>

            <Col xs="6" md="4" className="recipe-info-item">
                <AcUnit />
                <div>
                    <strong>Defrost</strong>
                    <span>{defrostDetails}</span>
                </div>
            </Col>

            <Col xs="6" md="4" className="recipe-info-item">
                <HourglassBottom />
                <div>
                    <strong>Prep Time</strong>
                    <span>{prepTimeDetails}</span>
                </div>
            </Col>

            <Col xs="6" md="4" className="recipe-info-item">
                <Thermometer />
                <div>
                    <strong>Preheat Temp</strong>
                    <span>{preheatDetails}</span>
                </div>
            </Col>

            {recipeTags && recipeTags.length > 0 && (
                <Col xs="12" className="recipe-info-item single-row">
                    <Tag />
                    <div>
                        <strong>Tags</strong>
                        <div className="recipe-tags">
                            {recipeTags.map((tag) => {
                                return <span key={tag.TagID}>{tag.Name}</span>
                            })}
                        </div>
                    </div>
                </Col>
            )}

        </Row>
    )
}

const Controls = ({ recipe }) => {
    const authContext = useAuth();

    const { modal, openModal } = useConfirmDeleteModal(recipe?.RecipeID);

    const navigate = useNavigate();

    if (!authContext.isAdmin) {
        return null;
    }

    return (
        <>
            {modal}

            <div className="bottom-buttons">
                <Button className="mangia-btn danger" onClick={() => openModal()}>
                    <Trash2 /> Delete
                </Button>
                <Button className="mangia-btn success" onClick={() => navigate(`/recipe/${recipe?.RecipeID}/edit`)}>
                    <Edit /> Edit
                </Button>
            </div>
        </>
    );
};

const HeaderImage = ({ recipe }) => {
    const categoryLabel = !recipe.Category ? <span className='uncategorized'>Uncategorized</span> : recipe.Category;
    const thumbnailStyle = useThumbnailBackgroundStyle(recipe, false);

    return (
        <div className='recipe-hero'>
            <img src={thumbnailStyle.thumbnail} alt={recipe.name} />

            <NewArrivalTag recipe={recipe} />
            <Rating rating={recipe?.Rating} size="30" />
            <div className="hero-category">
                <Restaurant />
                <span>{categoryLabel}</span>
            </div>
        </div>
    );
};


const useConfirmDeleteModal = (recipeID) => {
    const authContext = useAuth();
    const tokenFromStorage = authContext.tokenFromStorage;

    const navigate = useNavigate();

    const deleteHandler = async () => {
        await fetch(`/api/recipes/${recipeID}`, {
            method: 'DELETE',
            headers: {
                // This is required. NodeJS server won't know how to read it without it.
                'Content-Type': 'application/json',
                Authorization: `Bearer ${tokenFromStorage}`,
            },
        });
        navigate('/home');
    };

    const { modal, openModal } = useBetterModal({
        title: 'Delete this Recipe',
        content: () => <div>Are you sure you want to delete this recipe?</div>,
        footer: () => (
            <>
                <Button className="mangia-btn danger" onClick={deleteHandler}>
                    Yes, Delete
                </Button>
            </>
        ),
    });
    return { modal, openModal };
};

export default RecipeDetailsPage;
