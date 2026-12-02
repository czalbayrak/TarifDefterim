import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar({initialText = "", initialType = "name"}){
    const[text, setText]=useState(initialText);
    const[type, setType] = useState(initialType);
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        if(text.trim() === "") return;
        navigate(`/search?q=${encodeURIComponent(text.trim())}&type=${type}`);
    }
    
    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="e.g chicken or tomate"
              value={text}
              onChange={(event)=> setText(event.target.value)}
              aria-label="Search recipes"
            />
            <select value={type} onChange={(event)=> setType(event.target.value)} aria-label="Search by">
                <option value="name">by name</option>
                <option value="ingredient">by ingredient</option>
            </select>
            <button type="submit" className="btn">Search</button>
        </form>
    );
}

export default SearchBar;