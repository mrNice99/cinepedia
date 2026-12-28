import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import "./trailerDialog.scss";

// Mounted only while open, so closing it also stops the video.
const TrailerDialog = ({ videoKey, title, onClose }) => {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
  }, []);

  const close = () => dialog.current.close();

  return (
    <dialog
      ref={dialog}
      className="trailer"
      aria-label={`${title} trailer`}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && close()}
    >
      <div className="trailer__body">
        <button type="button" className="button trailer__close" onClick={close}>
          Close
        </button>
        <iframe
          title={`${title} trailer`}
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </dialog>
  );
};

TrailerDialog.propTypes = {
  videoKey: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default TrailerDialog;
