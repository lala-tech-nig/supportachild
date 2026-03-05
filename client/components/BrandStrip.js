import React from 'react';

const brands = [
    { name: 'UNICEF', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/UNICEF_Logo.svg' },
    { name: 'Save the Children', logo: 'https://upload.wikimedia.org/wikipedia/en/e/ee/Save_the_Children_logo.svg' },
    { name: 'UNESCO', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/UNESCO_logo.svg' },
    { name: 'WHO', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/WHO_logo.svg' },
    { name: 'Global Partnership for Education', logo: 'https://www.globalpartnership.org/sites/default/files/gpe_logo_primary_vertical_rgb.png' }
];

export default function BrandStrip() {
    return (
        <div className="w-full py-12 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-10">
                    In Partnership with Leading Organizations
                </p>
                <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Using text logos for now as placeholders for professional icons */}
                    <span className="text-2xl font-black text-slate-800 tracking-tighter italic">EDUCATE.NG</span>
                    <span className="text-2xl font-bold text-slate-700">LagosImpact</span>
                    <span className="text-2xl font-serif text-slate-800 italic">Foundation24</span>
                    <span className="text-2xl font-mono text-slate-900 font-bold">CHILD-RIGHTS</span>
                    <span className="text-2xl font-bold text-green-700">GreenFuture</span>
                </div>
            </div>
        </div>
    );
}
