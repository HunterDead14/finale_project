import { createContext, useContext, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const DrawerContext = createContext(null);

function useDrawerContext() {
  const context = useContext(DrawerContext);

  if (!context) {
    throw new Error('Drawer subcomponents must be used inside <Drawer>');
  }

  return context;
}

export function Drawer({ open, onClose, labelledBy, className = '', children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={className}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <DrawerContext.Provider value={{ onClose }}>{children}</DrawerContext.Provider>
    </dialog>
  );
}

Drawer.Header = function DrawerHeader({ children }) {
  return <div className="drawer-head">{children}</div>;
};

Drawer.Title = function DrawerTitle({ id, children }) {
  return (
    <h2 className="drawer-title" id={id}>
      {children}
    </h2>
  );
};

Drawer.Close = function DrawerClose() {
  const { onClose } = useDrawerContext();

  return (
    <button type="button" className="drawer-close" onClick={onClose} aria-label="Закрити">
      <X size={20} aria-hidden="true" />
    </button>
  );
};

Drawer.Body = function DrawerBody({ children }) {
  return <div className="drawer-body">{children}</div>;
};

Drawer.Footer = function DrawerFooter({ children }) {
  return <div className="drawer-foot">{children}</div>;
};
