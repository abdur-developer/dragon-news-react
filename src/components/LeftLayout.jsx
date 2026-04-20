import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const LeftLayout = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch("https://openapi.programming-hero.com/api/news/categories")
            .then(res => res.json())
            .then(data => setCategories(data.data.news_category));
    }, []);
    return (
        <div>
            <h4 className="text-black font-semibold">All Category</h4>
            <div className="flex flex-col">

            {
                categories.map(item =>
                    <NavLink to={`/category/${item.category_id}`} className='text-start pl-4 py-1 my-1 rounded-sm hover:bg-gray-200 hover:text-black hover:font-semibold'>{item.category_name}</NavLink>
                )
            }
            </div>
        </div>
    );
};

export default LeftLayout;