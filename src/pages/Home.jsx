import React, { useState } from "react";
import DarkModeToggle from "../components/DarkModeToggle";
import { FaSearch, FaPlus, FaPencilAlt, FaTrash } from "react-icons/fa";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import { useTodos } from "../context/TodoContext";

const Home = () => {
  const {
    todos,
    toggleTodo,
    deleteTodo,
    setFilter,
    setSearch,
    filter,
    search,
  } = useTodos();

  const [isOpen, setIsOpen] = useState(false);
  const [editTodoData, setEditTodoData] = useState(null);

  let visibleTodos = todos;
  if (filter === "completed") {
    visibleTodos = visibleTodos.filter((t) => t.completed);
  } else if (filter === "uncompleted") {
    visibleTodos = visibleTodos.filter((t) => !t.completed);
  }

  const filteredTodos = visibleTodos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col justify-between items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4 md:p-2 overflow-auto">
      <div className="flex flex-col mx-auto h-full md:px-8 max-w-[800px] w-full items-center gap-4 dark:bg-gray-900 dark:text-white">
        <h1 className="text-2xl font-bold mt-8 md:mt-20">TODO APP</h1>

        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <div className="relative w-full">
            <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search note..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-2 border border-purple-500 rounded outline-0 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          <div className="flex gap-4">
            <select
              id="options"
              onChange={(e) => setFilter(e.target.value)}
              className="bg-purple-500 text-white rounded-md px-3 py-2 outline-0 w-auto cursor-pointer"
            >
              <option className="bg-white text-purple-500" value="all">
                All
              </option>
              <option className="bg-white text-purple-500" value="completed">
                Completed
              </option>
              <option className="bg-white text-purple-500" value="uncompleted">
                Uncompleted
              </option>
            </select>

            <DarkModeToggle />
          </div>
        </div>

        {filteredTodos.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="w-full max-w-md">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className="group flex justify-between items-center cursor-pointer p-2 rounded mb-2 dark:bg-gray-900"
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="mr-3 w-5 h-5 accent-purple-500 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span
                    className={
                      todo.completed ? "line-through text-gray-400" : ""
                    }
                  >
                    {todo.text}
                  </span>
                </div>

                <div className="flex gap-3 text-gray-600 dark:text-gray-300 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => setEditTodoData(todo)}
                    className="hover:text-blue-500"
                  >
                    <FaPencilAlt />
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="hover:text-red-500"
                  >
                    <FaTrash />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 2xl:right-120 xl:right-70 lg:right-40 bg-purple-500 hover:bg-purple-600 cursor-pointer text-white rounded-full p-5 shadow-lg transition duration-300 z-50"
      >
        <FaPlus size={24} />
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />

      <Modal
        isOpen={!!editTodoData}
        onClose={() => setEditTodoData(null)}
        isEdit={true}
        currentTodo={editTodoData}
      />
    </div>
  );
};

export default Home;
