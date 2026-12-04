import { Chatbot } from './Chatbot';
import { EnquiryTab } from './EnquiryTab';
import { QuickContact } from './QuickContact';

/** The three floating groups. Positions are handled in widgets.css so they never collide. */
export function FloatingWidgets() {
  return (
    <>
      <EnquiryTab />
      <QuickContact />
      <Chatbot />
    </>
  );
}
