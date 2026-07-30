'use client';

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="block text-xs font-montserrat font-bold text-[#b58c27] uppercase tracking-wider mb-2">
          Your Name / Company
        </label>
        <input
          type="text"
          placeholder="e.g. John Doe / SYR OPCO"
          className="w-full bg-[#080808] border border-[#b58c27]/40 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#b58c27] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-montserrat font-bold text-[#b58c27] uppercase tracking-wider mb-2">
          Email / Phone Number
        </label>
        <input
          type="text"
          placeholder="contact@company.com or phone"
          className="w-full bg-[#080808] border border-[#b58c27]/40 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#b58c27] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-montserrat font-bold text-[#b58c27] uppercase tracking-wider mb-2">
          Service Required
        </label>
        <select className="w-full bg-[#080808] border border-[#b58c27]/40 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#b58c27] transition-colors text-white">
          <option className="bg-[#080808]">Coiled Tubing Unit</option>
          <option className="bg-[#080808]">Nitrogen Pumping Skid</option>
          <option className="bg-[#080808]">Wellhead Maintenance</option>
          <option className="bg-[#080808]">Slickline Services</option>
          <option className="bg-[#080808]">Drilling & Workover Rigs</option>
          <option className="bg-[#080808]">Stimulation Pumping</option>
          <option className="bg-[#080808]">Well Testing</option>
          <option className="bg-[#080808]">General Inquiry</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-montserrat font-bold text-[#b58c27] uppercase tracking-wider mb-2">
          Message Details
        </label>
        <textarea
          rows={4}
          placeholder="Details about well specs, location, or project scope..."
          className="w-full bg-[#080808] border border-[#b58c27]/40 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#b58c27] transition-colors"
        />
      </div>

      <button
        type="submit"
        className="bg-[#b58c27] hover:bg-[#dfca42] text-black font-montserrat font-bold text-sm tracking-wider uppercase py-4 rounded transition-colors duration-200"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
