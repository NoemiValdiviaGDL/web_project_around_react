import likeButton from "../../../images/me_gusta.svg";
import activeLikeIcon from "../../../images/me_gusta_active.svg";
import deleteButton from "../../../images/delete_icon.svg";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
function Card({ card, onCardClick, onCardLike, onCardDelete, isLiked }) {
  const { currentUser } = useContext(CurrentUserContext);
  const { name, link } = card;

  function handleLikeClick() {
    onCardLike(card);
  }
  function handleDeleteClick() {
    onCardDelete(card);
  }
  const cardLikeButtonClassName = `card__like-button ${
    isLiked ? "card__like-button_is-active" : ""
  }`;
  const likeIcon = isLiked ? activeLikeIcon : likeButton;
  return (
    <li className="card">
      <img
        className="card__picture"
        src={link}
        alt={name}
        onClick={() => onCardClick(card)}
      />

      <div className="card__description">
        <h2 className="card__title">{name}</h2>

        <button
          className={cardLikeButtonClassName}
          aria-label="Like card"
          type="button"
          onClick={handleLikeClick}
        >
          <img className="card__like-button-icon" src={likeIcon} alt="like" />
        </button>
      </div>
      <button
        className="card__delete-button"
        aria-label="Delete card"
        type="button"
        onClick={handleDeleteClick}
      >
        <img
          className="card__delete-button-icon"
          src={deleteButton}
          alt="delete button"
        />
      </button>
    </li>
  );
}
export default Card;
