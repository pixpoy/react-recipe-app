import './RecipeCard.css';
import { Link } from 'react-router-dom';

const RecipeCard = ({data}) => {
    return (
        <Link to={'/recipe/' + data.id} className="recipe-card-link">
            <div className="recipe-card-container">
                <img src={data.image} className='recipe-img' alt={data.title} loading="lazy" />
                <div className="recipe-card-content">
                    <h2 className='recipe-p'>{data.title}</h2>
                </div>
                <div className="recipe-gradient"></div>
            </div>
        </Link>
    )
}

export default RecipeCard;