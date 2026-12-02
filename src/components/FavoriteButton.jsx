import { useApp } from "../AppContext";

function FavoriteButton({ id, big = false }){
    const {isFavourite, toggleFavourite } = useApp();
    const saved = isFavourite(id);

    if(big){
        return(
            <button className="btn" onClick={() => toggleFavourite(id)}>
                {saved ? "♥ Remove from favourites" : "♡ Add to favourites"}
            </button>
        );
    }

    return (
        <button
          className="fav-button"
          onClick={() => toggleFavourite(id)}
          aria-label={saved ? "Remove from favourites" : "Add to favourites"}
          >
                  {saved ? "♥" : "♡"}
        </button>
    );
}

export default FavoriteButton;