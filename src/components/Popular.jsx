import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/splide.min.css';
import './Popular.css';
import { API_KEY } from '../assets/API_KEY';
import { Skeleton } from "@mui/material";

const Popular = () => {
    
    const [popular, setPopular] = useState([]);

    const getPopular = async () => { 
    
        const check = localStorage.getItem('popular');

        if(check) {
            setPopular(JSON.parse(check));
        }
        else {
            const api = await fetch(`https://api.spoonacular.com/recipes/random?apiKey=${API_KEY}&number=10`);
            const data = await api.json();
            if (!api.ok || !Array.isArray(data.recipes)) throw new Error('Unable to load popular recipes');
            localStorage.setItem('popular', JSON.stringify(data.recipes));
            setPopular(data.recipes);
        }
    }

    useEffect(() => {
        getPopular();
    },[])

    if(popular.length === 0) {
        const number = [1,2,3,4,5,6,7,8,9,10];
        return (
            <Splide options= {{
                perPage: 4,
                pagination: false,
                gap: '2rem'
            }}>
                {number.map((data) => (
                <SplideSlide key={data} >
                    <Skeleton height={200} width={300} />
                </SplideSlide>
            ))}
            </Splide>
        )
    }

    return (
        <div className="popular-container">
            <h1>Popular </h1>
            <Splide options={{
                perPage: 4,
                pagination: false,
                gap: '20px',
                breakpoints: {
                    980: { perPage: 3 },
                    680: { perPage: 1.35, arrows: false },
                },
            }}>
            {popular.map((recipe) => (
                <SplideSlide key={recipe.id}>
                    <RecipeCard data={recipe} />
                </SplideSlide>
            ))}
            </Splide>
        </div>
    )
}

export default Popular;