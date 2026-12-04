import createInnerPage from "../createInnerPage";

export default createInnerPage("Online MPHIDB", ({ page }) => {
  window.open(page.externalLink.href, "_blank", "noopener,noreferrer");

  return null;
});
