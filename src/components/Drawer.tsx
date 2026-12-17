import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { X } from 'lucide-react';

interface DrawerContextValue {
  onClose: () => void;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawerContext(): DrawerContextValue {
  const context = useContext(DrawerContext);

  if (!context) {
    throw new Error('Drawer subcomponents must be used inside <Drawer>');
  }

  return context;
}

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}

function DrawerRoot({ open, onClose, labelledBy, className = '', children }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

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
      onCancel={(event: SyntheticEvent<HTMLDialogElement>) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <DrawerContext.Provider value={{ onClose }}>{children}</DrawerContext.Provider>
    </dialog>
  );
}

function DrawerHeader({ children }: { children: ReactNode }) {
  return <div className="drawer-head">{children}</div>;
}

function DrawerTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 className="drawer-title" id={id}>
      {children}
    </h2>
  );
}

function DrawerClose() {
  const { onClose } = useDrawerContext();

  return (
    <button type="button" className="drawer-close" onClick={onClose} aria-label="Закрити">
      <X size={20} aria-hidden="true" />
    </button>
  );
}

function DrawerBody({ children }: { children: ReactNode }) {
  return <div className="drawer-body">{children}</div>;
}

function DrawerFooter({ children }: { children: ReactNode }) {
  return <div className="drawer-foot">{children}</div>;
}

interface DrawerComponent {
  (props: DrawerProps): ReactElement;
  Header: typeof DrawerHeader;
  Title: typeof DrawerTitle;
  Close: typeof DrawerClose;
  Body: typeof DrawerBody;
  Footer: typeof DrawerFooter;
}

/**
 * Compound Components: Drawer.Header / Title / Close / Body / Footer
 * спілкуються з коренем через контекст і використовують нативний <dialog>.
 */
export const Drawer = DrawerRoot as DrawerComponent;
Drawer.Header = DrawerHeader;
Drawer.Title = DrawerTitle;
Drawer.Close = DrawerClose;
Drawer.Body = DrawerBody;
Drawer.Footer = DrawerFooter;
