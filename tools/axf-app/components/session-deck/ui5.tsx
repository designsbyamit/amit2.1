// SAP UI5 Web Components used in the deck (from the Make Kit's
// bundled @ui5/webcomponents package). Importing registers the custom elements.
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents/dist/Tag.js";
import "@ui5/webcomponents/dist/Switch.js";
import "@ui5/webcomponents/dist/SegmentedButton.js";
import "@ui5/webcomponents/dist/SegmentedButtonItem.js";
import "@ui5/webcomponents/dist/ProgressIndicator.js";
import "@ui5/webcomponents/dist/Icon.js";
import "@ui5/webcomponents/dist/Link.js";
import "@ui5/webcomponents-icons/dist/accept.js";
import "@ui5/webcomponents-icons/dist/message-warning.js";
import "@ui5/webcomponents-icons/dist/slim-arrow-down.js";
import "@ui5/webcomponents-icons/dist/microphone.js";
import "@ui5/webcomponents-icons/dist/camera.js";
import "@ui5/webcomponents-icons/dist/navigation-right-arrow.js";
import "@ui5/webcomponents-icons/dist/navigation-left-arrow.js";
import "@ui5/webcomponents-icons/dist/undo.js";
import "@ui5/webcomponents-icons/dist/document-text.js";
import "@ui5/webcomponents-icons/dist/dark-mode.js";
import "@ui5/webcomponents-icons/dist/light-mode.js";
// Theme assets, so the deck can switch between Morning (light) and Evening (dark) 
import "@ui5/webcomponents/dist/Assets.js";
import type React from "react";

type UI5Element = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
  [prop: string]: unknown;
};

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "ui5-button": UI5Element;
      "ui5-tag": UI5Element;
      "ui5-switch": UI5Element;
      "ui5-segmented-button": UI5Element;
      "ui5-segmented-button-item": UI5Element;
      "ui5-progress-indicator": UI5Element;
      "ui5-icon": UI5Element;
      "ui5-link": UI5Element;
    }
  }
}

export {};
