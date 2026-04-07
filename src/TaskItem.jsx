import PropTypes from "prop-types";

// Ye Child Component hai. Ye khud koi data nahi banata, sab Parent se (props ke through) leta hai.
export default function TaskItem({ taskText, onDeleteClick , onEditClick}) {

  return (
    <li className="task-item">
      {/* Khana kha liya (text dikha diya) */}
      <span className="task-text">{taskText}</span>

      {/* Mummy ka diya hua function chala diya */}
      <span >
      <button className="edit-btn" onClick={onEditClick} >Edit</button>
      <button className="delete-btn" onClick={onDeleteClick}>Delete</button>
      </span>
    </li>
  );
}

TaskItem.propTypes = {
  taskText: PropTypes.string.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onEditClick: PropTypes.func.isRequired,
};