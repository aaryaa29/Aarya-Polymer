import imgPlasticRubberCare from '../assets/plastic_rubber_care.jpeg';
import imgWeldersAntiSpatter from '../assets/welders_anti_spatter.jpeg';
import imgRustOffAp40 from '../assets/rust_off_ap40.jpeg';
import imgMouldguardLubricants from '../assets/mouldguard_lubricants.jpeg';
import imgSiliconMouldRelease from '../assets/silicon_mould_release.jpeg';
import imgElectricContactCleaner from '../assets/electric_contact_cleaner.jpeg';
import imgChainSyntheticLubricant from '../assets/chain_synthetic_lubricant.jpeg';
import imgMoldCleanerDegreaser from '../assets/mold_cleaner_degreaser.jpeg';
import imgCarburetorCleaner from '../assets/carburetor_cleaner.jpeg';
import imgNonSiliconMouldRelease from '../assets/non_silicon_mould_release.jpeg';

export const products = [
  {
    id: 1,
    name: "Plastic & Rubber Care",
    variants: [
      { size: "100 ml", price: 60 },
      { size: "500 ml", price: 180 }
    ],
    image: imgPlasticRubberCare,
    description: "Silicone spray for tire and trim protecting. Effective vinyl and plastic cleaner.",
    details: {
      summary: "Restores satin shine and protects automotive & industrial plastic, vinyl, and rubber surfaces against cracking and fading.",
      points: [
        "Protects tyres, bumpers, dashboards, and rubber trims",
        "Repels dust and moisture with a non-greasy finish",
        "Safe on vinyl, plastic, and synthetic rubber"
      ]
    }
  },
  {
    id: 2,
    name: "Welders Anti Spatter Spray",
    oldPrice: 140,
    newPrice: 110,
    image: imgWeldersAntiSpatter,
    description: "Welding spatter release & prevention agent. Provides long term anti-adherent effect.",
    details: {
      summary: "Industrial-strength anti-spatter barrier that prevents weld spatter from sticking to metal workpieces, jigs, and MIG/MAG nozzles.",
      points: [
        "Long-term anti-adherent effect & weathering resistance",
        "Improves weld surface finish without grinding",
        "Extends welding torch nozzle and tip life"
      ]
    }
  },
  {
    id: 3,
    name: "Rust Off / AP-40",
    variants: [
      { size: "100 ml", price: 70 },
      { size: "500 ml", price: 240 }
    ],
    image: imgRustOffAp40,
    description: "High grade rust loosening compound with multiple functions. 3x faster action.",
    details: {
      summary: "Multi-purpose penetrating oil that rapidly breaks down rust and corrosion to free jammed bolts, nuts, valves, and moving linkages.",
      points: [
        "3x faster penetration on seized fasteners & hinges",
        "Displaces moisture and leaves a protective lubricating film",
        "Ideal for industrial maintenance & workshop repair"
      ]
    }
  },
  {
    id: 4,
    name: "Mould Guard Lubricants",
    variants: [
      { size: "500 ml", price: 230 }
    ],
    image: imgMouldguardLubricants,
    description: "Oil based heavy duty corrosion protector for ferrous metals. Long term protection.",
    details: {
      summary: "Oil-based heavy-duty corrosion inhibitor engineered to shield precision dies, moulds, and ferrous metal parts during storage or transit.",
      points: [
        "Forms a soft, self-healing oily protective film",
        "Long-term rust protection in humid shop-floor environments",
        "Easy to wipe off or remove before production"
      ]
    }
  },
  {
    id: 5,
    name: "Silicon Mould Release Spray",
    variants: [
      { size: "500 ml", price: 80 }
    ],
    image: imgSiliconMouldRelease,
    description: "Economical crystal clear, non-toxic mould release spray. Up to 20 cycles per application.",
    details: {
      summary: "Crystal-clear silicone release agent for plastic injection moulding and rubber processing that ensures smooth, defect-free part ejection.",
      points: [
        "Economical — up to 20 release cycles per spray",
        "Non-staining, non-toxic, suited for intricate moulds",
        "Reduces flow friction, assuring full-shots & faster cycle time"
      ]
    }
  },
  {
    id: 6,
    name: "Electric Contact Cleaner",
    variants: [
      { size: "100 ml", price: 60 },
      { size: "500 ml", price: 150 }
    ],
    image: imgElectricContactCleaner,
    description: "Removes grease, oil, and dirt from electrical contacts and components.",
    details: {
      summary: "Fast-acting precision cleaner that strips away oil, carbon dust, grease, and oxidation from sensitive electrical and electronic assemblies.",
      points: [
        "Cleans switches, relays, MCBs, PCBs, and connectors",
        "Quick-evaporating formula leaves zero conductive residue",
        "Improves electrical continuity and reduces contact arcing"
      ]
    }
  },
  {
    id: 7,
    name: "Chain and Synthetic Adhesive Lubricant",
    variants: [
      { size: "100 ml", price: 70 },
      { size: "500 ml", price: 240 }
    ],
    image: imgChainSyntheticLubricant,
    description: "Premium synthetic adhesive lubricant for heavy duty chains and gears.",
    details: {
      summary: "High-tack synthetic lubricant formulated to cling tightly to fast-moving drive chains, open gears, wire ropes, and bearings.",
      points: [
        "Resists fling-off under high-speed & heavy-load operation",
        "Reduces metal-to-metal wear, friction, and chain noise",
        "Protects rollers and pins against water washout & rust"
      ]
    }
  },
  {
    id: 8,
    name: "Mold Cleaner and Degreaser",
    variants: [
      { size: "100 ml", price: 60 },
      { size: "500 ml", price: 150 }
    ],
    image: imgMoldCleanerDegreaser,
    description: "Industrial strength mold cleaner and degreaser for maintaining clean equipment.",
    details: {
      summary: "Heavy-duty solvent degreaser that dissolves built-up oil, grease, wax, and release-agent deposits from moulds and machine parts.",
      points: [
        "Restores clean cavity surfaces on injection & blow moulds",
        "Penetrates tight vents and ejector pins rapidly",
        "Dries quickly with no oily film before coating or storage"
      ]
    }
  },
  {
    id: 9,
    name: "Carburetor, Break & Chain Cleaner",
    oldPrice: 190,
    newPrice: 150,
    image: imgCarburetorCleaner,
    description: "High-performance cleaner for carburetors, brakes, and chains. Quickly removes dirt, grease, and grime.",
    details: {
      summary: "Powerful 3-in-1 automotive and industrial cleaner that flushes out varnish, carbon buildup, brake dust, and thick chain grime.",
      points: [
        "Clears clogged carburetor jets, throttle bodies & chokes",
        "Degreases brake discs, calipers, and drive chains cleanly",
        "Fast-drying pressurized spray for instant workshop use"
      ]
    }
  },
  {
    id: 10,
    name: "Non Silicon Mould Release Spray",
    variants: [
      { size: "500 ml", price: 85 }
    ],
    image: imgNonSiliconMouldRelease,
    description: "Non-silicone release agent, ideal for intricate moulds or parts requiring post-moulding painting.",
    details: {
      summary: "Silicone-free release spray designed for moulded components that undergo painting, printing, bonding, or electroplating after ejection.",
      points: [
        "Zero silicone contamination — safe for post-mould finishing",
        "Crystal clear, non-staining, up to 20 cycles per application",
        "Reduces flow friction for clean fill on intricate moulds"
      ]
    }
  }
];
