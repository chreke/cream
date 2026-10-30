/* Submit the form containing the focused element on Ctrl+Enter or Cmd+Enter.
 * Listens in the capture phase so that widgets handling Enter themselves,
 * such as Tom Select, don't swallow the shortcut.
 */
document.addEventListener(
  "keydown",
  function (event) {
    if (
      event.key !== "Enter" ||
      !(event.ctrlKey || event.metaKey) ||
      event.repeat ||
      event.isComposing
    ) {
      return;
    }
    var form = event.target.closest("form");
    if (form) {
      event.preventDefault();
      event.stopPropagation();
      form.requestSubmit();
    }
  },
  true
);
