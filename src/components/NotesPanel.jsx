import { useState } from "react";

export default function NotesPanel({ notes, rangeStart, rangeEnd, formatRange, addNote, deleteNote }) {
  const [text, setText] = useState("");

  const handleSave = () => {
    if (!text.trim()) return;
    addNote(text.trim());
    setText("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSave();
  };

  const label = formatRange();

  return (
    <div className="notes-panel">
      <div className="notes-header">
        <span className="notes-title">Notes</span>
        {label && <span className="notes-range-badge">{label}</span>}
      </div>

      <div className="notes-lines">
        {Array.from({ length: 6 }).map((_, i) => {
          const note = notes[i];
          return (
            <div key={i} className="note-line">
              {note ? (
                <div className="note-entry">
                  <span className="note-line-text">{note.text}</span>
                  <button
                    className="note-del-btn"
                    onClick={() => deleteNote(note.id)}
                    aria-label="Delete note"
                  >×</button>
                </div>
              ) : (
                <div className="note-blank-line" />
              )}
            </div>
          );
        })}
        {notes.length > 6 && (
          <div className="notes-overflow">+{notes.length - 6} more</div>
        )}
      </div>

      <div className="notes-input-area">
        <textarea
          className="notes-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder={label ? `Note for ${label}…` : "Add a note…"}
          rows={2}
        />
        <button className="notes-add-btn" onClick={handleSave} disabled={!text.trim()}>
          Add
        </button>
      </div>
    </div>
  );
}
