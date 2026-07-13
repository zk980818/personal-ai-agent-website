export function setPageTitle(title: string) {
  document.title = title === "Zachary OS" ? title : `${title} | Zachary OS`;
}
