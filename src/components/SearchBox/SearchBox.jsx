import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";
import css from './SearchBox.module.css'

export default function SearchBox() {
  const dispatch = useDispatch();
  const value = useSelector(state => state.filters.name);

  return (
    <div className={css.search}>
      <p className={css.searchText}>Find contacts by name</p>
      <input
        className={css.searchInput}
        type="text"
        value={value}
        onChange={e => dispatch(changeFilter(e.target.value))}
      />
    </div>
  );
}