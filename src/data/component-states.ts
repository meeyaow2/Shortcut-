/**
 * The states each common component needs. Shortcut editorial, based on
 * what design systems document for these components. Not every component
 * needs every state: mark the rest as not applicable.
 */

export interface ComponentState {
  id: string;
  name: string;
  what: string;
}

export interface ComponentStates {
  id: string;
  name: string;
  states: ComponentState[];
}

const s = (id: string, name: string, what: string): ComponentState => ({ id, name, what });

const interactive = [
  s("default", "Default", "At rest, before any interaction."),
  s("hover", "Hover", "A pointer is over it. Desktop only: never the only way to discover something."),
  s("focus", "Focus visible", "Reached with the keyboard. A clear, high-contrast indicator."),
  s("active", "Pressed", "While being clicked or tapped."),
  s("disabled", "Disabled", "Not available. Say why nearby, or consider leaving it enabled and explaining on use."),
];

export const componentStates: ComponentStates[] = [
  { id: "button", name: "Button", states: [...interactive, s("loading", "Loading", "After pressing, while the action runs. Keep the width so the layout does not jump."), s("success", "Done", "Optional confirmation that the action worked, if nothing else on the page changes.")] },
  { id: "input", name: "Text input", states: [s("empty", "Empty", "With its label, and a hint if the format matters."), s("filled", "Filled", "With a realistic value, including the longest likely one."), s("focus", "Focus", "Being typed in."), s("hover", "Hover", "A pointer is over it."), s("error", "Error", "Invalid, with a message that says how to fix it."), s("disabled", "Disabled", "Cannot be changed now."), s("readonly", "Read-only", "Can be read and copied, but not changed."), s("autofill", "Autofilled", "Filled by the browser. Check the browser's styling does not break your design.")] },
  { id: "checkbox", name: "Checkbox", states: [s("unchecked", "Unchecked", "Not selected."), s("checked", "Checked", "Selected."), s("indeterminate", "Indeterminate", "Some, not all, of its children are selected."), s("focus", "Focus visible", "Reached with the keyboard."), s("disabled", "Disabled", "Cannot be changed now, checked or unchecked."), s("error", "Error", "A required choice was missed.")] },
  { id: "select", name: "Dropdown (select)", states: [s("placeholder", "No selection", "Prompting for a choice."), s("selected", "Selected", "With the longest option chosen."), s("hover", "Hover", "A pointer is over it."), s("open", "Open", "The options are showing, with the current one marked."), s("focus", "Focus visible", "Reached with the keyboard."), s("error", "Error", "No valid choice made."), s("disabled", "Disabled", "Cannot be changed now."), s("empty-list", "No options", "Nothing to choose from, with a reason.")] },
  { id: "toggle", name: "Switch", states: [s("off", "Off", "The setting is off."), s("on", "On", "The setting is on."), s("focus", "Focus visible", "Reached with the keyboard."), s("disabled", "Disabled", "Cannot be changed now."), s("pending", "Pending", "The change is being saved, if it takes time.")] },
  { id: "link", name: "Link", states: [s("default", "Default", "Recognisable as a link, not by colour alone."), s("hover", "Hover", "A pointer is over it."), s("focus", "Focus visible", "Reached with the keyboard."), s("visited", "Visited", "Optional: useful in content, rarely in apps.")] },
  { id: "card", name: "Clickable card", states: [s("default", "Default", "At rest."), s("hover", "Hover", "Shows the whole card is clickable."), s("focus", "Focus visible", "The whole card shows focus, not just the title."), s("selected", "Selected", "If cards can be selected."), s("loading", "Loading", "A skeleton with the same size."), s("missing-image", "Missing image", "When the image fails or is absent."), s("long-content", "Long content", "Long titles and text, truncated or wrapped.")] },
  { id: "table", name: "Data table", states: [s("loading", "Loading", "Skeleton rows that match the columns."), s("default", "Populated", "With realistic data, including long values."), s("empty", "Empty", "No data yet, with how to add some."), s("no-results", "No results", "Filters exclude everything, with a way to clear them."), s("error", "Error", "Data failed to load, with retry."), s("row-hover", "Row hover", "If rows are clickable."), s("row-selected", "Row selected", "With bulk actions shown."), s("sorted", "Sorted", "Which column and which direction.")] },
  { id: "modal", name: "Modal dialog", states: [s("open", "Open", "Focus inside, page behind inert."), s("long", "Long content", "Scrolls inside, with actions still reachable."), s("loading", "Submitting", "While its action runs."), s("error", "Error", "The action failed; the dialog stays open with input kept."), s("mobile", "Small screen", "Full screen or a bottom sheet.")] },
  { id: "tabs", name: "Tabs", states: [s("default", "Unselected tab", "At rest."), s("selected", "Selected tab", "Clearly marked, not by colour alone."), s("hover", "Hover", "A pointer is over a tab."), s("focus", "Focus visible", "Reached with the keyboard."), s("overflow", "Overflow", "More tabs than fit: scroll or a menu."), s("disabled", "Disabled tab", "Rarely a good idea; consider hiding it.")] },
  { id: "search", name: "Search", states: [s("empty", "Empty", "With a label or visible prompt, and suggestions if you have them."), s("focus", "Focus", "Ready to type; recent searches may appear."), s("typing", "Typing", "Showing suggestions as people type, if supported."), s("results", "Results", "With the query visible and matches highlighted."), s("no-results", "No results", "Says nothing matched and suggests what to try."), s("loading", "Searching", "If results take time to arrive."), s("error", "Error", "Search failed, with retry."), s("clear", "Clear", "A way to clear the query.")] },
  { id: "file-upload", name: "File upload", states: [s("empty", "Empty", "What files are accepted, and the size limit."), s("drag-over", "Drag over", "A file is being dragged over the drop area."), s("focus", "Focus visible", "The upload button is reachable and focused with the keyboard."), s("uploading", "Uploading", "Progress for each file, with a way to cancel."), s("uploaded", "Uploaded", "File name, size and a way to remove or replace it."), s("error-type", "Wrong file type", "Says which types are accepted."), s("error-size", "Too large", "Says the limit and the file's size."), s("error-network", "Upload failed", "With retry, keeping other files."), s("disabled", "Disabled", "Cannot upload now, with why.")] },
  { id: "navigation", name: "Navigation", states: [s("default", "Default item", "At rest."), s("hover", "Hover", "A pointer is over an item."), s("focus", "Focus visible", "Reached with the keyboard."), s("current", "Current page", "Marked visually and with aria-current."), s("expanded", "Expanded group", "A section with its children showing."), s("collapsed", "Collapsed group", "A section with its children hidden."), s("mobile", "Small screen", "Collapsed into a menu or bottom bar."), s("badge", "With a count", "Unread or pending items, if used.")] },
  { id: "page", name: "Page or screen", states: [s("loading", "Loading", "First load."), s("default", "Populated", "With realistic content."), s("empty", "Empty", "First use, before there is data."), s("error", "Error", "Failed to load, with retry and a way out."), s("partial", "Partial", "Some parts loaded, some failed."), s("offline", "Offline", "If people may lose connection."), s("no-permission", "No permission", "Says who can grant access.")] },
];

export function getComponentStates(id: string): ComponentStates | undefined {
  return componentStates.find((c) => c.id === id);
}

export function statesToMarkdown(component: ComponentStates, done: string[], na: string[]): string {
  const lines = [`# ${component.name} states`, "", "Exported from Shortcut's Component State Generator.", ""];
  for (const st of component.states) {
    const mark = done.includes(st.id) ? "[x]" : na.includes(st.id) ? "[-]" : "[ ]";
    lines.push(`- ${mark} **${st.name}**: ${st.what}${na.includes(st.id) ? " (not applicable)" : ""}`);
  }
  return lines.join("\n") + "\n";
}
