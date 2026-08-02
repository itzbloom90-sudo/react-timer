import { useState } from "react";
import { useAppDispatch, useAppState } from "../context/AppContext";

function TopBar() {
  const { profileName } = useAppState();
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(profileName);

  const initial = profileName.trim().charAt(0).toUpperCase();

  const commit = () => {
    dispatch({ type: "SET_PROFILE_NAME", payload: draft.trim() });
    setIsEditing(false);
  };

  return (
    <header className="topbar">
      <div className="topbar__search">
        <span aria-hidden="true">⌕</span>
        <span className="topbar__search-placeholder">Search</span>
      </div>

      <div className="topbar__actions">
        <button className="topbar__icon-btn" aria-label="Notifications">
          🔔
        </button>

        {isEditing ? (
          <form
            className="topbar__name-form"
            onSubmit={(e) => {
              e.preventDefault();
              commit();
            }}
          >
            <input
              autoFocus
              className="topbar__name-input"
              value={draft}
              placeholder="Your name"
              maxLength={24}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commit}
              aria-label="Your name"
            />
          </form>
        ) : (
          <button
            className="topbar__avatar"
            onClick={() => {
              setDraft(profileName);
              setIsEditing(true);
            }}
            aria-label={profileName ? `Signed in as ${profileName}` : "Set your name"}
            title={profileName || "Click to set your name"}
          >
            {initial || <span className="topbar__avatar-placeholder" aria-hidden="true" />}
          </button>
        )}
      </div>
    </header>
  );
}

export default TopBar;
