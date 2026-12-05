import React, { useRef } from "react";

function QRTypeSelector({ types, selectedType, onSelect }) {
  const sliderRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollLeft.current = sliderRef.current.scrollLeft;
    sliderRef.current.classList.add("dragging");
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    sliderRef.current.scrollLeft = scrollLeft.current - (e.pageX - startX.current);
  };

  const stopDragging = () => {
    isDragging.current = false;
    sliderRef.current?.classList.remove("dragging");
  };

  return (
    <div
      className="type-grid"
      ref={sliderRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={stopDragging}
      onMouseLeave={stopDragging}
    >
      {types.map((type) => (
        <button
          key={type.id}
          type="button"
          className={`type-card btn ${selectedType === type.id ? "active" : ""}`}
          onClick={() => {
            if (!isDragging.current) onSelect(type.id);
          }}
          draggable="false"
        >
          <span className="type-icon"><img src={type.icon}/></span>
          <span className="type-label">{type.label}</span>
        </button>
      ))}
    </div>
  );
}

export default QRTypeSelector;
