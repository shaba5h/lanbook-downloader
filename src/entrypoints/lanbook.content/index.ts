import { mount, unmount } from "svelte";
import Button from "./Button.svelte";


export default defineContentScript({
  matches: ["*://reader.lanbook.com/book/*"],
  cssInjectionMode: "manifest",

  async main(ctx) {
    const ui = createIntegratedUi(ctx, {
      position: "inline",
      anchor: "#toolbarViewerRight .ebs-buttons",
      onMount(container) {
        return mount(Button, {
          target: container,
        });
      },
      onRemove: (app) => {
        unmount(app);
      },
    });

    ui.autoMount();
  },
});
