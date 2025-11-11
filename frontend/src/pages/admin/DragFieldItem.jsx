import React, { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";

const ItemType = "FIELD";

const DragFieldItem = ({ field, index, moveField, onEdit, onDelete }) => {
  const ref = useRef(null);

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: () => {
      console.log("Dragging field:", { fieldId: field._id, index });
      return { index, fieldId: field._id };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: ItemType,
    hover: (draggedItem, monitor) => {
      if (!ref.current) {
        return;
      }

      const dragIndex = draggedItem.index;
      const hoverIndex = index;

      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return;
      }

      // Determine rectangle on screen
      const hoverBoundingRect = ref.current?.getBoundingClientRect();

      // Get vertical middle
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

      // Determine mouse position
      const clientOffset = monitor.getClientOffset();

      // Get pixels to the top
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%

      // Dragging downwards
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      // Dragging upwards
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      // Time to actually perform the action
      console.log("Moving field from", dragIndex, "to", hoverIndex);
      moveField(dragIndex, hoverIndex);

      // Note: we're mutating the monitor item here!
      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
      draggedItem.index = hoverIndex;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`bg-white rounded-lg shadow-md p-6 flex justify-between items-start transition-all ${
        isDragging ? "opacity-50 scale-95" : "opacity-100"
      } ${
        isOver ? "border-2 border-blue-500 shadow-lg" : "border border-gray-200"
      }`}
      style={{ cursor: "move" }}
    >
      <div className="flex items-start gap-4 flex-1">
        {/* Drag Handle */}
        <div className="text-gray-400 cursor-move pt-1 hover:text-gray-600 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8h16M4 16h16"
            />
          </svg>
        </div>

        {/* Field Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-bold">
              #{field.order + 1}
            </span>
            <h3 className="text-lg font-semibold text-gray-900">
              {field.label}
            </h3>
          </div>

          <div className="flex items-center gap-3 text-sm flex-wrap">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">
              {field.type}
            </span>
            {field.required && (
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded font-medium">
                Required
              </span>
            )}
            <span className="text-gray-500">
              Name:{" "}
              <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                {field.name}
              </span>
            </span>
          </div>

          {field.options && field.options.length > 0 && (
            <p className="text-sm text-gray-500 mt-2">
              <span className="font-medium">Options:</span>{" "}
              {field.options.map((o) => o.label).join(", ")}
            </p>
          )}

          {field.validation && Object.keys(field.validation).length > 0 && (
            <p className="text-sm text-gray-500 mt-2">
              <span className="font-medium">Validation:</span>
              {field.validation.min && ` Min: ${field.validation.min}`}
              {field.validation.max && ` Max: ${field.validation.max}`}
              {field.validation.regex && ` Pattern: ${field.validation.regex}`}
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 ml-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded transition"
          title="Edit field"
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
          title="Delete field"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DragFieldItem;
