import './Cuisine.css';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import { API_KEY } from '../assets/API_KEY';
import { Skeleton } from '@mui/material';

const Cuisine = () => {
    
    const [cuisine, setCuisine] = useState([]);
    const params = useParams();

    useEffect(() => {
        let active = true;
        const getCuisine = async () => {
            const data = await fetch(`https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&cuisine=${params.type}`);
            const recipe = await data.json();
            if (active) setCuisine(Array.isArray(recipe.results) ? recipe.results : []);
        };
        setCuisine([]);
        getCuisine().catch(() => active && setCuisine([]));
        return () => { active = false; };
    }, [params.type]);

    if(cuisine.length === 0) 
    {
        const number = [1,2,3,4,5,6,7,8,9,10];
        return (
            <div className="cuisine-skeleton">
            {number.map((data) => (
            <Skeleton 
                variant='rounded'
                width={300}
                height={200}
                key={data}
                animation='wave'
                className='cuisine-skltn'
            />
            ))}
            </div>
        )
    }

    return (
        <div className="cuisine-container">
            {cuisine.map((data) => (
                <RecipeCard data={data} key={data.id} />
            ))}
        </div>
    )
}

export default Cuisine;