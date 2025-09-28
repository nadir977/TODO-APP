import React, { useState, useEffect } from "react";
import { useTodos } from "../context/TodoContext";

const Modal = ({ isOpen, onClose, isEdit = false, currentTodo = null }) => {
  const { addTodo, editTodo } = useTodos();
  const [text, setText] = useState(currentTodo ? currentTodo.text : "");

  useEffect(() => {
    if (currentTodo) {
      setText(currentTodo.text);
    } else {
      setText("");
    }
  }, [currentTodo, isOpen]);

  if (!isOpen) return null;

  const handleApply = () => {
    if (text.trim()) {
      if (isEdit && currentTodo) {
        editTodo(currentTodo.id, text);
      } else {
        addTodo(text);
      }
      setText("");
      onClose();
    }
  };

  return (
    <div
      id="modal-backdrop"
      onClick={(e) => e.target.id === "modal-backdrop" && onClose()}
      className="fixed inset-0 bg-transparent bg-opacity-50 flex justify-center items-center z-50 mx-6 sm:mx-0"
    >
      <div
        className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg w-[400px] dark:border dark:border-white relative"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4 text-center uppercase dark:text-white">
          {isEdit ? "Edit Note" : "New Note"}
        </h2>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Input your note..."
          className="w-full p-2 border border-purple-500 dark:border-white rounded outline-0 dark:bg-gray-800 dark:text-white mb-14"
        />

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded border border-purple-500 text-purple-500 hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 rounded bg-purple-500 hover:bg-purple-600 text-white"
          >
            {isEdit ? "Update" : "Apply"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
