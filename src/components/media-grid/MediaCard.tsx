import { MediaCardBody } from "./MediaCardBody";
import { MediaCardImage } from "./MediaCardImage";
import { MediaCardMedia } from "./MediaCardMedia";
import { MediaCardOverlay } from "./MediaCardOverlay";
import { MediaCardRoot } from "./MediaCardRoot";
import { MediaCardTopBar } from "./MediaCardTopBar";
import { MediaCardVideoIndicator } from "./MediaCardVideoIndicator";

export { MediaCardBody, type MediaCardBodyProps } from "./MediaCardBody";
export { MediaCardImage, type MediaCardImageProps } from "./MediaCardImage";
export { MediaCardMedia, type MediaCardMediaProps } from "./MediaCardMedia";
export { MediaCardOverlay, type MediaCardOverlayProps } from "./MediaCardOverlay";
export { MediaCardRoot, type MediaCardRootProps } from "./MediaCardRoot";
export { MediaCardTopBar, type MediaCardTopBarProps } from "./MediaCardTopBar";
export {
  MediaCardVideoIndicator,
  type MediaCardVideoIndicatorProps,
} from "./MediaCardVideoIndicator";

export const MediaCard = {
  Root: MediaCardRoot,
  Media: MediaCardMedia,
  Image: MediaCardImage,
  TopBar: MediaCardTopBar,
  VideoIndicator: MediaCardVideoIndicator,
  Overlay: MediaCardOverlay,
  Body: MediaCardBody,
};
