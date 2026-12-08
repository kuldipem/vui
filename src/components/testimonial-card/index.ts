import { TestimonialCardAuthor } from "./TestimonialCardAuthor";
import { TestimonialCardAvatar } from "./TestimonialCardAvatar";
import { TestimonialCardFooter } from "./TestimonialCardFooter";
import { TestimonialCardHeader } from "./TestimonialCardHeader";
import { TestimonialCardQuote } from "./TestimonialCardQuote";
import { TestimonialCardRoot } from "./TestimonialCardRoot";
import { TestimonialCardStamp } from "./TestimonialCardStamp";

export { TestimonialCardAuthor } from "./TestimonialCardAuthor";
export { TestimonialCardAvatar } from "./TestimonialCardAvatar";
export { TestimonialCardFooter } from "./TestimonialCardFooter";
export { TestimonialCardHeader } from "./TestimonialCardHeader";
export { TestimonialCardQuote } from "./TestimonialCardQuote";
export { TestimonialCardRoot } from "./TestimonialCardRoot";
export { TestimonialCardStamp } from "./TestimonialCardStamp";
export {
  testimonialCardQuoteVariants,
  testimonialCardRootVariants,
  type TestimonialCardAuthorProps,
  type TestimonialCardAvatarProps,
  type TestimonialCardFooterProps,
  type TestimonialCardHeaderProps,
  type TestimonialCardQuoteProps,
  type TestimonialCardQuoteVariantProps,
  type TestimonialCardRootProps,
  type TestimonialCardRootVariantProps,
  type TestimonialCardStampProps,
} from "./types";

/** Composable testimonial and peer-endorsement card family. */
export const TestimonialCard = {
  Root: TestimonialCardRoot,
  Header: TestimonialCardHeader,
  Stamp: TestimonialCardStamp,
  Quote: TestimonialCardQuote,
  Footer: TestimonialCardFooter,
  Avatar: TestimonialCardAvatar,
  Author: TestimonialCardAuthor,
};
