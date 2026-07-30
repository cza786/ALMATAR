'use client';

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="block text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider mb-2">
          Your Name / Company
        </label>
        <input
          type="text"
          placeholder="e.g. John Doe / SYR OPCO"
          className="w-full bg-white border border-[#a8812a] rounded px-4 py-3 text-[#0a0a0a] text-sm focus:outline-none focus:border-[#7a5c1a] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider mb-2">
          Email / Phone Number
        </label>
        <input
          type="text"
          placeholder="contact@company.com or phone"
          className="w-full bg-white border border-[#a8812a] rounded px-4 py-3 text-[#0a0a0a] text-sm focus:outline-none focus:border-[#7a5c1a] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider mb-2">
          Service Required
        </label>
        <select className="w-full bg-white border border-[#a8812a] rounded px-4 py-3 text-[#0a0a0a] text-sm focus:outline-none focus:border-[#7a5c1a] transition-colors">
          <option>Coiled Tubing Unit</option>
          <option>Nitrogen Pumping Skid</option>
          <option>Wellhead Maintenance</option>
          <option>Slickline Services</option>
          <option>Drilling & Workover Rigs</option>
          <option>Stimulation Pumping</option>
          <option>Well Testing</option>
          <option>General Inquiry</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider mb-2">
          Message Details
        </label>
        <textarea
          rows={4}
          placeholder="Details about well specs, location, or project scope..."
          className="w-full bg-white border border-[#a8812a] rounded px-4 py-3 text-[#0a0a0a] text-sm focus:outline-none focus:border-[#7a5c1a] transition-colors"
        />
      </div>

      <button
        type="submit"
        className="bg-[#a8812a] hover:bg-[#7a5c1a] text-black hover:text-white font-montserrat font-bold text-sm tracking-wider uppercase py-4 rounded transition-colors duration-200 shadow-md"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
