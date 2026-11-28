import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';

const RING_SIZE_ROWS = [
  { us: '4', uk: 'H', eu: '47', diameterMm: '14.9', circumferenceMm: '46.8' },
  { us: '5', uk: 'J½', eu: '49', diameterMm: '15.7', circumferenceMm: '49.3' },
  { us: '6', uk: 'L½', eu: '52', diameterMm: '16.5', circumferenceMm: '51.9' },
  { us: '7', uk: 'N½', eu: '54', diameterMm: '17.3', circumferenceMm: '54.4' },
  { us: '8', uk: 'P½', eu: '57', diameterMm: '18.1', circumferenceMm: '57.0' },
  { us: '9', uk: 'R½', eu: '59', diameterMm: '18.9', circumferenceMm: '59.5' },
];

export function RingSizeGuideModal() {
  const isOpen = useStore((s) => s.isRingGuideOpen);
  const setOpen = useStore((s) => s.setRingGuideOpen);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#292725]/40 transition-opacity" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 bg-[#FAF8F3] border border-[#E5DDD0] p-6 md:p-10 max-h-[88vh] overflow-y-auto atelier-scroll">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5DDD0]">
            <div>
              <p className="eyebrow text-[#8A6D3B] mb-2">Atelier Fit Reference</p>
              <Dialog.Title className="font-display text-3xl text-[#292725]">
                Ring Size Guide
              </Dialog.Title>
            </div>
            <Dialog.Close
              aria-label="Close ring size guide"
              className="p-2 text-[#292725] hover:text-[#8A6D3B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </Dialog.Close>
          </div>

          <Dialog.Description className="text-[14px] leading-relaxed text-[#68625B] mt-5">
            Measure the inside diameter of a ring that fits comfortably, or wrap a strip of paper
            snugly around the base of your finger and mark where the ends meet.
          </Dialog.Description>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#292725] text-[11px] uppercase tracking-[0.14em] text-[#68625B]">
                  <th className="py-3 pr-4 font-semibold">US / CA</th>
                  <th className="py-3 pr-4 font-semibold">UK / AU</th>
                  <th className="py-3 pr-4 font-semibold">EU</th>
                  <th className="py-3 pr-4 font-semibold">Diameter</th>
                  <th className="py-3 font-semibold">Circumference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] text-[14px] tabular-nums">
                {RING_SIZE_ROWS.map((row) => (
                  <tr key={row.us} className="hover:bg-[#F0EAE0]/60">
                    <td className="py-3 pr-4 font-medium text-[#292725]">{row.us}</td>
                    <td className="py-3 pr-4 text-[#68625B]">{row.uk}</td>
                    <td className="py-3 pr-4 text-[#68625B]">{row.eu}</td>
                    <td className="py-3 pr-4 text-[#68625B]">{row.diameterMm} mm</td>
                    <td className="py-3 text-[#68625B]">{row.circumferenceMm} mm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-[#F0EAE0] p-4 text-[13px] text-[#292725] leading-relaxed">
            <strong className="font-semibold">Atelier Note:</strong> For wider silhouettes such as
            our Aurélie Dome Band (6mm), we recommend sizing up half a size if you are between
            measurements.
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
