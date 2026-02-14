import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-10 py-16">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Info Side */}
        <div className="lg:w-1/3">
           <h1 className="text-5xl font-black text-textdark mb-8">Get In Touch</h1>
           <p className="text-textgray mb-12 text-lg">
             Have a question about a product, shipping, or just want to say hello? We'd love to hear from you.
           </p>

           <div className="space-y-8">
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                   <Mail size={20} className="text-textdark" />
                </div>
                <div>
                   <h3 className="font-bold text-lg">Email</h3>
                   <p className="text-textgray">hello@serent.com</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                   <Phone size={20} className="text-textdark" />
                </div>
                <div>
                   <h3 className="font-bold text-lg">Phone</h3>
                   <p className="text-textgray">+1 (555) 123-4567</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                   <MapPin size={20} className="text-textdark" />
                </div>
                <div>
                   <h3 className="font-bold text-lg">Studio</h3>
                   <p className="text-textgray">123 Serenity Lane<br/>Design District, NY 10012</p>
                </div>
             </div>
           </div>
        </div>

        {/* Form Side */}
        <div className="lg:w-2/3 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-luxury">
           <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-textdark ml-2">Name</label>
                    <input type="text" className="w-full bg-cream/30 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-black transition-colors" placeholder="Jane Doe" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-textdark ml-2">Email</label>
                    <input type="email" className="w-full bg-cream/30 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-black transition-colors" placeholder="jane@example.com" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-bold text-textdark ml-2">Message</label>
                 <textarea className="w-full bg-cream/30 border border-gray-200 rounded-2xl px-6 py-4 h-40 focus:outline-none focus:border-black transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              <button className="bg-black text-white px-10 py-4 rounded-full font-bold text-lg w-full md:w-auto hover:opacity-80 transition-opacity">
                Send Message
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;