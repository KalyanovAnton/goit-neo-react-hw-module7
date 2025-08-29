import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsOps";
import css from './Contact.module.css'

export default function Contact({ contact: { id, name, number } }) {
  const dispatch = useDispatch();

  return (
    <div className={css.listItem}>
      <div>
        <p>{name}</p>
        <p>{number}</p>
      </div>
      <button type="button" onClick={() => dispatch(deleteContact(id))}>Delete</button>
    </div>
  );
}