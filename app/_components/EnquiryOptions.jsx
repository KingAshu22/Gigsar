// Free vs Premium choice shown on the last step of the Send Enquiry popup.
// Used by the artist list (home page) and the artist page sidebar.

const FREE_FEATURES = [
  ["✔️", "Basic Enquiry Management"],
  ["✔️", "Free Consultation"],
  ["✔️", "Standard Service Time"],
  ["❌", "General Event Assistance"],
];

const PREMIUM_FEATURES = [
  ["✔️", "Prioritize Enquiries"],
  ["✔️", "Avoid SPAM Enquiries"],
  ["✔️", "Fast Service"],
  ["✔️", "Dedicated Artist Manager"],
  ["✔️", "Customized Solutions"],
];

function OptionCard({ title, features, fee, selected, onSelect }) {
  const colors = selected ? "bg-primary text-white" : "bg-gray-50";
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer p-2 w-full rounded-lg border border-gray-300 ${colors}`}
    >
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <ul className="text-gray-700">
        {features.map(([mark, label]) => (
          <li
            key={label}
            className={`flex items-center text-sm whitespace-nowrap ${colors}`}
          >
            <span className="mr-2">{mark}</span> {label}
          </li>
        ))}
      </ul>
      <p className="font-bold my-2 text-lg">Fees: ₹{fee}/-</p>
    </div>
  );
}

export default function EnquiryOptions({ enquiryOption, setEnquiryOption, premiumFee }) {
  return (
    <div className="flex gap-2">
      <OptionCard
        title="General Enquiry"
        features={FREE_FEATURES}
        fee={0}
        selected={enquiryOption === "free"}
        onSelect={() => setEnquiryOption("free")}
      />
      <OptionCard
        title="Premium Enquiry"
        features={PREMIUM_FEATURES}
        fee={premiumFee}
        selected={enquiryOption === "premium"}
        onSelect={() => setEnquiryOption("premium")}
      />
    </div>
  );
}
