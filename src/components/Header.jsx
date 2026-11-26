import './Header.css';
import { GiSpoon } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div className="header-container">
            <Link to={'/' } className="brand-link" aria-label="All Recipes home">
                <h1>
                    <span className="brand-mark"><GiSpoon /></span>
                    <span>All Recipes</span>
                </h1>
            </Link>
        </div>
    )
}

export default Header;