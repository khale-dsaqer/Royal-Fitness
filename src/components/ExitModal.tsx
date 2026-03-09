import { useState } from "react";

type Props = {
  onConfirm: () => void;
};

export default function ExitModal({ onConfirm }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="exit-btn" onClick={() => setOpen(true)}>
        Close site
      </button>

      {open && (
        <div className="exit-modal" onClick={() => setOpen(false)}>
          <div className="exit-modal__content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm exit</h3>
            <p>Are you sure you want to close site?</p>

            <div className="exit-modal__actions">
              <button type="button" className="yes" onClick={onConfirm}>
                Yes, close
              </button>
              <button type="button" className="no" onClick={() => setOpen(false)}>
                No, I want to stay
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
