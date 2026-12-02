import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../api";

function CategoryFilter({ active }){
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        getCategories().then((data) => setCategories(data));
    },[]);

    return (
        <div className="chips">
          {categories.map((name) => (
            <Link
              key={name}
              to={`/search?category=${name}`}
              className={name === active ? "chip active" : "chip"}
            >
              {name}
            </Link>
          ))}
        </div>
      );
    }
    
    export default CategoryFilter;

