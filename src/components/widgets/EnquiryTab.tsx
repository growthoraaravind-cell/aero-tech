import { LuMessageSquareText } from 'react-icons/lu';
import { useEnquiry } from '@/app/EnquiryContext';
import { Modal } from '@/components/ui/Modal';
import { EnquiryForm } from './EnquiryForm';

/** Vertical edge tab on the right with a pulsing glow; opens the slide-in enquiry form. */
export function EnquiryTab() {
  const { open, openEnquiry, closeEnquiry } = useEnquiry();
  return (
    <>
      <button type="button" className="enq-tab" onClick={openEnquiry} aria-haspopup="dialog" aria-label="Open enquiry form" data-cursor="link">
        <LuMessageSquareText aria-hidden="true" />
        <span>Enquiry</span>
      </button>
      <Modal open={open} onClose={closeEnquiry} title="Send us an enquiry" variant="side">
        <p className="enq-lead">Tell us what you need and our team will respond.</p>
        <EnquiryForm compact onDone={closeEnquiry} />
      </Modal>
    </>
  );
}
