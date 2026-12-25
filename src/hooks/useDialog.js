import { useEffect, useRef, useState } from 'react';

/**
 * Opens a native <dialog> as a modal for as long as the component is mounted.
 * The browser supplies the focus trap and inert background. Focus return is
 * done here, because React removes the dialog before the browser can do it.
 * Spread the returned props onto the <dialog>.
 */
export function useDialog(onClose) {
  const ref = useRef(null);
  // Read while rendering, before anything in the dialog takes the focus.
  const [opener] = useState(() => document.activeElement);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  return {
    ref,
    // Escape: keep the dialog open so its exit animation can play.
    onCancel: (event) => {
      event.preventDefault();
      onClose();
    },
    // Browsers may still close it themselves (e.g. a second Escape).
    onClose: (event) => {
      if (!event.currentTarget.open) onClose();
    },
    // The dialog fills the screen, so a click on it is a click on the backdrop.
    onClick: (event) => {
      if (event.target === event.currentTarget) onClose();
    },
  };
}
