export interface CollectionGalleryItem {
  id: string;
  imageNumber: number;
  title: string;
  category: string;
  image: string;
  badge?: string;
  description: string;
  specs?: { label: string; value: string }[];
}

export interface HeroCollectionSlide {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  pill: string;
  subtitle: string;
  description: string;
  heroImage: string;
  sectionId: string;
  exploreRoute: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  gallery: CollectionGalleryItem[];
  desktopPosition?: string;
  mobilePosition?: string;
}

export const HERO_COLLECTIONS: HeroCollectionSlide[] = [
  // 1. FABRICS
  {
    id: 'fabrics',
    slug: 'fabrics',
    title: 'Fabrics',
    eyebrow: 'Mill Archives & Fine Textile Retail',
    pill: 'TEXTILE ARCHIVE',
    subtitle: 'Curated mill archives & running cloths',
    description:
      'Four decades of direct mill partnerships. From pure French flax linens and Super 120s–150s Merino wools to authentic South Indian handlooms and imported Italian suitings.',
    heroImage: '/images/hero/hero-fabrics.png',
    desktopPosition: '72% 52%',
    mobilePosition: '68% 60%',
    sectionId: 'collection-fabrics',
    exploreRoute: '/fabrics',
    highlights: [
      'Raymond Super 120s–150s Wool',
      'Linen Club 100% French Flax',
      'Mafatlal 2-Ply Cottons',
      'South Indian Handlooms',
      'Italian Suiting & Shirting',
    ],
    specs: [
      { label: 'Documented Mills', value: '7 Major Mills + Italian Importers' },
      { label: 'Running Inventory', value: '400+ Bolt Variations' },
      { label: 'Retail & Wholesale', value: 'Custom Cut Meterage Available' },
      { label: 'Heritage', value: 'Est. 1979 in Bengaluru' },
    ],
    gallery: [
      {
        id: 'fabrics-master',
        imageNumber: 7,
        title: 'Fabrics — Master Collection Archive',
        category: 'Textile Archive',
        image: '/collections-images/7.png',
        badge: 'Curated Rolls',
        description: 'Comprehensive running rolls of all suiting, shirting, and trouser fabrics curated directly from India’s top tier textile mills.',
        specs: [
          { label: 'Weave Type', value: 'Twill, Herringbone, Poplin, Plain' },
          { label: 'Available Widths', value: '58" / 60" Suiting, 36" / 58" Shirting' },
        ],
      },
      {
        id: 'fabrics-raymond',
        imageNumber: 35,
        title: 'Raymond Fine Suiting & Worsteds',
        category: 'Indian Luxury Mill',
        image: '/collections-images/35.png',
        badge: 'Super 120s – 150s',
        description: 'India’s legendary woolen mill standard. Exquisite all-wool and poly-wool worsteds designed for all-season corporate and wedding tailoring.',
        specs: [
          { label: 'Composition', value: 'Merino Wool & Wool-Rich Blends' },
          { label: 'Recommended For', value: 'Bespoke Suits, Tuxedos & Blazers' },
        ],
      },
      {
        id: 'fabrics-siyarams',
        imageNumber: 36,
        title: "Siyaram's Royal Suiting",
        category: 'Indian Mill Archive',
        image: '/collections-images/36.png',
        badge: 'Crease Resistant',
        description: 'High-durability poly-viscose and poly-wool blends engineered for daily executive travel, corporate trousers, and formal blazers.',
        specs: [
          { label: 'Composition', value: 'Poly-Viscose & Micro-Poly Blends' },
          { label: 'Finish', value: 'Wrinkle Recovery & Soil Release' },
        ],
      },
      {
        id: 'fabrics-linen-club',
        imageNumber: 37,
        title: 'Linen Club Pure Flax',
        category: 'European Flax Certified',
        image: '/collections-images/37.png',
        badge: '100% French Flax',
        description: 'The global benchmark for pure linen fabrics. Spun from authentic French and Belgian flax, offering unparalleled breathability and organic texture.',
        specs: [
          { label: 'Composition', value: '100% Pure Certified European Flax' },
          { label: 'Ideal For', value: 'Summer Jackets, Modi Coats & Kurtas' },
        ],
      },
      {
        id: 'fabrics-mafatlal',
        imageNumber: 38,
        title: 'Mafatlal Heritage Cottons',
        category: 'Heritage Shirting',
        image: '/collections-images/38.png',
        badge: 'High-Count 2-Ply',
        description: 'Historic Mumbai mill renowned for crisp formal shirting, uniform-grade drill fabrics, and soft-touch daily office wear.',
        specs: [
          { label: 'Composition', value: '100% Combed Compact Cotton' },
          { label: 'Weave', value: 'Broadcloth, Oxford & Pinpoint' },
        ],
      },
      {
        id: 'fabrics-uthayam',
        imageNumber: 40,
        title: 'Uathayam Handloom Weaves',
        category: 'Fine Handloom Cloth',
        image: '/images/hero/hero-south-indian-ethnics.png',
        badge: 'Handloom Authenticity',
        description: 'Renowned festive handloom cloth engineered with exceptional yarn counts for traditional South Indian weddings and ritual celebrations.',
        specs: [
          { label: 'Yarn Count', value: '100s / 120s Fine Handloom Cotton' },
          { label: 'Occasion', value: 'Traditional Temple & Wedding Rituals' },
        ],
      },
      {
        id: 'fabrics-italian-shirting',
        imageNumber: 41,
        title: 'Italian Shirting & Trouser Cloths',
        category: 'European Imported',
        image: '/collections-images/41.png',
        badge: 'Egyptian Giza Cotton',
        description: 'Imported Italian mill lengths featuring silky Egyptian Giza long-staple cottons with rich silky hand-feel and vibrant color depth.',
        specs: [
          { label: 'Import Provenance', value: 'Northern Italy Mills' },
          { label: 'Yarn Count', value: 'Double Twist 120/2 and 140/2' },
        ],
      },
      {
        id: 'fabrics-italian-suiting',
        imageNumber: 42,
        title: 'Italian Blazer & Suit Cloths',
        category: 'European Luxury Worsteds',
        image: '/collections-images/42.png',
        badge: 'Super 130s Merino',
        description: 'Lustrous, lightweight Italian suiting cloths milled from Australian extra-fine Merino wool. Effortless natural drape for high-end tailoring.',
        specs: [
          { label: 'Weight', value: '240 – 280 GSM (Four Season)' },
          { label: 'Drape Quality', value: 'Supple & Fluid Sartorial Fall' },
        ],
      },
    ],
  },

  // 2. FINE SUITS
  {
    id: 'fine-suits',
    slug: 'fine-suits',
    title: 'Fine Suits',
    eyebrow: 'Bespoke Western Sartorial Atelier',
    pill: 'BESPOKE TAILORING',
    subtitle: 'Bespoke floating canvas tailoring',
    description:
      'Master-tailored in Bengaluru using authentic horsehair floating canvas, hand-padded lapel rolls, functional surgeon cuffs, and Milanese buttonholes.',
    heroImage: '/images/hero/hero-fine-suits.png',
    desktopPosition: '76% 8%',
    mobilePosition: '74% 10%',
    sectionId: 'collection-fine-suits',
    exploreRoute: '/collections/suits-blazers',
    highlights: [
      'Full Floating Horsehair Canvas Construction',
      'Hand-Padded Peak & Notch Lapel Rolls',
      'Functional Working Sleeve Surgeon Cuffs',
      'Bespoke Cut from Individual Body Patterns',
      'Interactive 3D Showroom Visualization',
    ],
    specs: [
      { label: 'Tailoring Construction', value: 'Full Canvas / Half Canvas' },
      { label: 'Fittings Protocol', value: 'Baste Fitting + Final Fitting' },
      { label: 'Lining Options', value: 'Bemberg Cupro / Silk Satin' },
      { label: 'Buttons', value: 'Natural Horn, Corozo & Mother of Pearl' },
    ],
    gallery: [
      {
        id: 'fine-suits-two-piece',
        imageNumber: 1,
        title: 'Classic Two-Piece Business Suit',
        category: 'Daily & Office Formal',
        image: '/collections-images/1.png',
        badge: 'Everyday Formal',
        description: 'A clean, well-fitted jacket and matching trousers tailored for daily office wear, client meetings, and formal travel.',
        specs: [
          { label: 'Style', value: '2-Button Jacket & Trousers' },
          { label: 'Best For', value: 'Office, Meetings & Formal Events' },
        ],
      },
      {
        id: 'fine-suits-three-piece',
        imageNumber: 11,
        title: 'Three-Piece Suit with Waistcoat',
        category: 'Wedding & Executive Wear',
        image: '/collections-images/11.png',
        badge: 'With Matching Vest',
        description: 'Includes a tailored jacket, matching waistcoat, and trousers for a sharp, layered look that stays neat even when the jacket is off.',
        specs: [
          { label: 'Style', value: 'Jacket, Waistcoat & Trousers' },
          { label: 'Best For', value: 'Receptions, Weddings & Events' },
        ],
      },
      {
        id: 'fine-suits-double-breasted',
        imageNumber: 12,
        title: 'Double-Breasted Formal Suit',
        category: 'Structured Formal',
        image: '/collections-images/12.png',
        badge: 'Bold & Classic',
        description: 'Features overlapping front flaps with two rows of buttons and wide lapels, giving a strong, confident silhouette.',
        specs: [
          { label: 'Style', value: 'Double-Breasted Front Closure' },
          { label: 'Best For', value: 'Formal Dinners & Celebrations' },
        ],
      },
      {
        id: 'fine-suits-tuxedo',
        imageNumber: 13,
        title: 'Black Tuxedo & Dinner Suit',
        category: 'Evening & Black-Tie',
        image: '/collections-images/13.png',
        badge: 'Evening Wear',
        description: 'Designed for evening parties and black-tie occasions with smooth satin-trimmed lapels and a crisp, tailored finish.',
        specs: [
          { label: 'Style', value: 'Satin Lapel Dinner Jacket' },
          { label: 'Best For', value: 'Cocktail Nights & Galas' },
        ],
      },
      {
        id: 'fine-suits-linen-summer',
        imageNumber: 14,
        title: 'Lightweight Linen & Summer Suit',
        category: 'Warm Weather Tailoring',
        image: '/collections-images/14.png',
        badge: 'Breathable Fabric',
        description: 'Made from airy linen and lightweight cotton-wool blends to keep you cool and comfortable in warm weather and daytime functions.',
        specs: [
          { label: 'Fabric', value: 'Pure Linen & Lightweight Blends' },
          { label: 'Best For', value: 'Daytime Weddings & Summer Wear' },
        ],
      },
      {
        id: 'fine-suits-blazer-set',
        imageNumber: 15,
        title: 'Smart-Casual Blazer & Trouser Set',
        category: 'Smart Casual',
        image: '/collections-images/15.png',
        badge: 'Versatile Pairing',
        description: 'A relaxed, versatile blazer paired with contrasting tailored trousers—easy to dress up with a shirt or wear casually.',
        specs: [
          { label: 'Style', value: 'Single Blazer & Contrast Trousers' },
          { label: 'Best For', value: 'Smart Casual & Weekend Gatherings' },
        ],
      },
      {
        id: 'fine-suits-sage-three-piece',
        imageNumber: 49,
        title: 'Sage Green Three-Piece Suit',
        category: 'Wedding & Executive Wear',
        image: '/images/products/sage-green-three-piece-suit.jpg',
        badge: 'Three-Piece Tailoring',
        description: 'Single-breasted sage jacket paired with a contoured five-button waistcoat and matching trousers.',
        specs: [
          { label: 'Style', value: '3-Piece Jacket, Waistcoat & Trousers' },
          { label: 'Best For', value: 'Daytime Receptions & Events' },
        ],
      },
      {
        id: 'fine-suits-powder-blue-tuxedo',
        imageNumber: 50,
        title: 'Powder Blue & Navy Shawl-Lapel Tuxedo',
        category: 'Evening & Black-Tie',
        image: '/images/products/powder-blue-navy-tuxedo-lookbook.jpg',
        badge: 'Contrast Shawl Lapel',
        description: 'Contrast midnight-navy satin shawl lapel paired with a powder-blue dinner jacket, waistcoat, and tailored trousers.',
        specs: [
          { label: 'Style', value: 'Contrast Satin Shawl Lapel' },
          { label: 'Best For', value: 'Cocktail Evenings & Receptions' },
        ],
      },
      {
        id: 'fine-suits-sage-beaded-tuxedo',
        imageNumber: 51,
        title: 'Sage Beaded Shawl-Lapel Dinner Suit',
        category: 'Evening & Reception Wear',
        image: '/images/products/sage-beaded-shawl-tuxedo.jpg',
        badge: 'Hand-Beaded Detail',
        description: 'Sage evening blazer with hand-beaded floral shoulder and cuff accents paired with black satin shawl lapels.',
        specs: [
          { label: 'Style', value: 'Beaded Shawl-Lapel Dinner Jacket' },
          { label: 'Best For', value: 'Sangeet, Galas & Receptions' },
        ],
      },
      {
        id: 'indo-waistcoat-master',
        imageNumber: 5,
        title: 'Waistcoats — Sartorial Master',
        category: 'Sartorial Waistcoats',
        image: '/collections-images/5.png',
        badge: 'Contoured Fit',
        description: 'Master collection of contoured vests crafted for formal suit layering, wedding receptions, and black-tie cocktails.',
        specs: [
          { label: 'Front Cut', value: 'Angled Peak Bottom / Straight Hem' },
          { label: 'Pocket Styling', value: 'Double Jet Welts' },
        ],
      },
      {
        id: 'indo-classic-waistcoat',
        imageNumber: 19,
        title: 'Classic Tailored Waistcoat',
        category: 'Formal Vest',
        image: '/collections-images/19.png',
        badge: 'Back-Cinch Adjustment',
        description: 'Fitted waistcoat with functional back-cinch adjuster strap, deep armhole curve for shirts, and handcrafted buttonholes.',
        specs: [
          { label: 'Hardware', value: 'Vintage Brass Cinch Slider' },
          { label: 'Back Fabric', value: 'Heavyweight Satin / Match Cloth' },
        ],
      },
    ],
  },

  // 3. ETHNICS
  {
    id: 'ethnics',
    slug: 'ethnics',
    title: 'Ethnics',
    eyebrow: 'Complete Indian Heritage & Contemporary Fusion',
    pill: 'ETHNIC & INDO-WESTERN',
    subtitle: 'Traditional silks, kurta pyjamas, Modi coats, Bandhgalas & waistcoats',
    description:
      'Complete ethnic dressing combining South Indian traditional silks, breathable cottons, and kurta pyjamas with structured Indo-Western Modi coats, Bandhgalas, and tailored waistcoats.',
    heroImage: '/images/hero/hero-south-indian-ethnics.png',
    desktopPosition: '75% 8%',
    mobilePosition: '74% 10%',
    sectionId: 'collection-ethnics',
    exploreRoute: '/collections/ethnics',
    highlights: [
      'Concealed & Hand-Stitched Plackets',
      'Bangalore Pure Silks & South Handloom Cottons',
      'Tailored Modi Coats, Bandhgalas & Waistcoats',
      'Comfort-Cut Churidars & Dhoti Drape Trousers',
      'Festive Color Palette & Subtle Texture Weaves',
    ],
    specs: [
      { label: 'Silhouettes', value: 'Kurtas, Dhotis, Modi Coats, Bandhgalas & Waistcoats' },
      { label: 'Fabrics', value: 'Mulmul Cotton, Bangalore Silk, Slub Linen & Suitings' },
      { label: 'Occasion', value: 'Festive, Pujas, Traditional Gatherings' },
      { label: 'Cut', value: 'Made-to-Measure Comfort & Grace' },
    ],
    gallery: [
      {
        id: 'ethnics-dhoti-shirt',
        imageNumber: 39,
        title: 'South Indian Dhoti & Silk Shirt Set',
        category: 'South Indian Traditional',
        image: '/images/pages/ethnics-hero.webp',
        badge: 'Wedding & Temple Wear',
        description: 'Classic South Indian bordered dhoti paired with a matching pure silk or crisp cotton shirt, ideal for weddings, poojas, and family ceremonies.',
        specs: [
          { label: 'Includes', value: 'Bordered Dhoti & Matching Shirt' },
          { label: 'Border', value: 'Traditional Gold Zari Border' },
        ],
      },
      {
        id: 'ethnics-panche-angavastram',
        imageNumber: 40,
        title: 'Panche & Angavastram Ceremonial Set',
        category: 'South Indian Heritage',
        image: '/images/hero/hero-south-indian-ethnics.png',
        badge: '100% Pure Cotton & Silk',
        description: 'Authentic South Indian panche (veshti) with a matching angavastram shoulder cloth, woven for traditional rituals and auspicious occasions.',
        specs: [
          { label: 'Includes', value: 'Panche (Veshti) & Angavastram' },
          { label: 'Finish', value: 'Soft Handloom Weave' },
        ],
      },
      {
        id: 'ethnics-kurta-dhoti',
        imageNumber: 6,
        title: 'Silk Kurta & Bordered Dhoti',
        category: 'Festive South Indian',
        image: '/collections-images/6.png',
        badge: 'Signature Traditional',
        description: 'A graceful pure silk kurta paired with a traditional zari-bordered dhoti, tailored for comfortable all-day festive celebrations.',
        specs: [
          { label: 'Collar Style', value: 'Mandarin Stand Collar' },
          { label: 'Bottom', value: 'Traditional Zari-Bordered Dhoti' },
        ],
      },
      {
        id: 'ethnics-kurta-pyjama',
        imageNumber: 20,
        title: 'Classic Cotton-Silk Kurta & Pyjama',
        category: 'Festive & Family Wear',
        image: '/collections-images/20.png',
        badge: 'Hand-Finished Placket',
        description: 'Soft cotton-silk kurta with side pockets and a relaxed drawstring pyjama, crafted for family gatherings and festive evenings.',
        specs: [
          { label: 'Fabric', value: 'Breathable Cotton-Silk Blend' },
          { label: 'Bottom', value: 'Classic Drawstring Pyjama' },
        ],
      },
      {
        id: 'ethnics-ready-dhoti',
        imageNumber: 21,
        title: 'Ready-to-Wear Dhoti & Shirt Combo',
        category: 'Easy Drape Traditional',
        image: '/collections-images/21.png',
        badge: 'Pre-Stitched Comfort',
        description: 'Convenient ready-to-wear dhoti with a secure adjustable waist and side pocket, paired with a matching traditional half or full-sleeve shirt.',
        specs: [
          { label: 'Fit', value: 'Adjustable Waist with Pocket' },
          { label: 'Best For', value: 'Festivals, Pujas & Celebrations' },
        ],
      },
      {
        id: 'ethnics-mundu-kurta',
        imageNumber: 22,
        title: 'Handloom Cotton Kurta & Mundu',
        category: 'Daytime Traditional',
        image: '/collections-images/22.png',
        badge: 'Lightweight Handloom',
        description: 'Airy handloom cotton short or long kurta paired with a crisp mundu, keeping you cool and traditional during daytime ceremonies.',
        specs: [
          { label: 'Fabric', value: '100% Handloom Cotton' },
          { label: 'Comfort', value: 'All-Day Breathable Weave' },
        ],
      },
      {
        id: 'indo-modi-master',
        imageNumber: 4,
        title: 'Modi Coats & Jackets — Master Collection',
        category: 'Stand-Collar Tailoring',
        image: '/collections-images/4.png',
        badge: 'Contemporary Fusion',
        description: 'The quintessential modern Indian formal layer. Clean stand-collar cut with welted chest and waist flap pockets.',
        specs: [
          { label: 'Closure', value: '5-Button Center Front' },
          { label: 'Pockets', value: 'Chest Welt + Dual Flap Hip Pockets' },
        ],
      },
      {
        id: 'indo-classic-modi',
        imageNumber: 17,
        title: 'Classic Modi Coat',
        category: 'Sleeveless Jacket',
        image: '/collections-images/17.png',
        badge: 'Heritage Formal',
        description: 'Impeccably tailored sleeveless stand-collar Modi jacket crafted from textured suiting fabric with satin piped pocket welts.',
        specs: [
          { label: 'Buttons', value: 'Custom Enamel Shank Buttons' },
          { label: 'Lining', value: 'Contrast Silky Viscose Satin' },
        ],
      },
      {
        id: 'indo-bandhgala',
        imageNumber: 18,
        title: 'Tailored Bandhgala Formal Coat',
        category: 'Evening Royal Coat',
        image: '/collections-images/18.png',
        badge: 'Black-Tie Indian Formal',
        description: 'Full-sleeve structured Bandhgala coat combining regal Indian neckline with Savile Row sleeve setting and tailored waist suppression.',
        specs: [
          { label: 'Shoulder', value: 'Lightly Padded British Shoulder' },
          { label: 'Back', value: 'Double Side Vents for Fluid Seating' },
        ],
      },
      {
        id: 'indo-sky-blue-brocade',
        imageNumber: 52,
        title: 'Sky Blue Brocade Indo-Western Jacket',
        category: 'Indo-Western',
        image: '/images/products/sky-blue-brocade-indo-western.jpg',
        badge: 'Brocade Layering',
        description: 'Stand-collar sky blue floral brocade coat layered over a silver-grey kurta and tailored trousers.',
        specs: [
          { label: 'Collar', value: 'Mandarin Stand Collar' },
          { label: 'Best For', value: 'Sangeet & Daytime Celebrations' },
        ],
      },
      {
        id: 'indo-ivory-chikankari',
        imageNumber: 53,
        title: 'Ivory Embroidered Open Indo-Western Jacket',
        category: 'Indo-Western',
        image: '/images/products/ivory-chikankari-indo-western.jpg',
        badge: 'Intricate Embroidery',
        description: 'Heavily embroidered white-on-ivory Indo-Western jacket layered over a textured kurta.',
        specs: [
          { label: 'Workmanship', value: 'All-Over Tonal Thread Embroidery' },
          { label: 'Best For', value: 'Mehendi, Haldi & Engagement' },
        ],
      },
      {
        id: 'indo-ivory-crested-bandhgala',
        imageNumber: 54,
        title: 'Ivory Crested Bandhgala Indo-Western',
        category: 'Bandhgala Coat',
        image: '/images/products/ivory-crested-bandhgala-suit.jpg',
        badge: 'Embroidered Crest',
        description: 'Tailored ivory open-front Bandhgala with gold embroidered chest crest, collar, and cuffs.',
        specs: [
          { label: 'Detail', value: 'Gold Embroidered Chest Crest & Cuffs' },
          { label: 'Best For', value: 'Receptions & Festive Formal' },
        ],
      },
      {
        id: 'indo-navy-beaded-bandhgala',
        imageNumber: 55,
        title: 'Navy Beaded-Shoulder Bandhgala Coat',
        category: 'Bandhgala Coat',
        image: '/images/products/navy-beaded-shoulder-bandhgala.jpg',
        badge: 'Hand-Beaded Shoulder',
        description: 'Royal midnight navy Bandhgala jacket with metallic hand-beaded shoulder embroidery.',
        specs: [
          { label: 'Detail', value: 'Hand-Beaded Shoulder Motifs' },
          { label: 'Best For', value: 'Evening Receptions & Cocktail Galas' },
        ],
      },
    ],
  },

  // 4. WEDDING COLLECTIONS
  {
    id: 'weddings-collections',
    slug: 'wedding-collections',
    title: 'Weddings Collections',
    eyebrow: 'Regal Ceremonial & Bridal Groom Trousseaus',
    pill: 'REGAL CEREMONIAL',
    subtitle: 'Regal sherwanis & ceremonial brocades',
    description:
      'Grand wedding attire crafted for grooms, reception galas, and festive celebrations. Intricate zardozi threadwork, rich brocades, and made-to-measure regal drape.',
    heroImage: '/images/hero/hero-weddings.png',
    desktopPosition: '74% 8%',
    mobilePosition: '73% 10%',
    sectionId: 'collection-weddings-collections',
    exploreRoute: '/collections/sherwanis',
    highlights: [
      'Royal Hand-Embroidered Zardozi & Resham Threadwork',
      'Pure Silk Brocades & Velvet Collar Detailing',
      'Flawless Anatomic Tailoring for Grooms',
      'Coordinated Stoles, Safas & Pocket Squares',
      'Private Bengaluru Showroom Groom Styling Concierge',
    ],
    specs: [
      { label: 'Occasions', value: 'Barat, Wedding Ceremony, Sangeet & Reception' },
      { label: 'Garment Length', value: 'Below Knee Regal Achkan Drape' },
      { label: 'Accents', value: 'Handmade Metal Shank Buttons & Epaulettes' },
      { label: 'Delivery Time', value: 'Made-to-Measure Bespoke Schedule' },
    ],
    gallery: [
      {
        id: 'wedding-sherwani-master',
        imageNumber: 2,
        title: 'Sherwanis — Royal Occasionwear Master',
        category: 'Ceremonial Master',
        image: '/collections-images/2.png',
        badge: 'Imperial Lineage',
        description: 'The definitive royal groom silhouette. Sculpted chest, high mandarin collar, and regal flare crafted for wedding magnificence.',
        specs: [
          { label: 'Embroidery', value: 'Tone-on-tone Resham & Antique Zari' },
          { label: 'Cut', value: 'Imperial Flared Hem with Front Slit' },
        ],
      },
      {
        id: 'wedding-royal-sherwani',
        imageNumber: 13,
        title: 'Royal Sherwani Model I',
        category: 'Bespoke Groom Sherwani',
        image: '/collections-images/13.png',
        badge: 'Zari Accents',
        description: 'Majestic ivory and gold groom sherwani with rich textured brocade and hand-finished placket. Engineered for comfortable movement during ceremony rituals.',
        specs: [
          { label: 'Base Cloth', value: 'Handloom Raw Silk & Jacquard' },
          { label: 'Buttons', value: 'Antique Gold Filigree Shank Buttons' },
        ],
      },
      {
        id: 'wedding-classic-achkan',
        imageNumber: 14,
        title: 'Classic Achkan Sherwani',
        category: 'Aristocratic Achkan',
        image: '/collections-images/14.png',
        badge: 'Minimal Regal Line',
        description: 'Clean, understated aristocratic achkan featuring architectural front closure, tailored waistline, and discreet welt pocket detailing.',
        specs: [
          { label: 'Silhouette', value: 'Slim Contoured Achkan' },
          { label: 'Styling', value: 'Pairs with Churidar & Velvet Stole' },
        ],
      },
      {
        id: 'wedding-reception-bandhgala',
        imageNumber: 18,
        title: 'Bespoke Reception Bandhgala',
        category: 'Evening Reception Coat',
        image: '/collections-images/18.png',
        badge: 'Black-Tie Sangeet',
        description: 'Impeccable dark formal Bandhgala coat tailored for cocktail evenings and wedding receptions with rich silk pocket square.',
        specs: [
          { label: 'Fabric', value: 'Italian Black Wool-Silk Blend' },
          { label: 'Lining', value: 'Burgundy Cupro Jacquard Lining' },
        ],
      },
      {
        id: 'wedding-ivory-zardozi-sherwani',
        imageNumber: 56,
        title: 'Ivory Zardozi Shoulder-Embroidered Sherwani',
        category: 'Bespoke Groom Sherwani',
        image: '/images/products/ivory-zardozi-shoulder-sherwani.jpg',
        badge: 'Front & Back Zardozi',
        description: 'Ivory silk sherwani featuring tonal gold zardozi embroidery flowing across the chest, shoulder, and back.',
        specs: [
          { label: 'Workmanship', value: 'Gold Zardozi & Collar Detailing' },
          { label: 'Best For', value: 'Wedding Ceremony & Barat' },
        ],
      },
      {
        id: 'wedding-ivory-gold-jaal-sherwani',
        imageNumber: 57,
        title: 'Ivory Gold Jaal Open Sherwani',
        category: 'Bespoke Groom Sherwani',
        image: '/images/products/ivory-gold-jaal-open-sherwani.jpg',
        badge: 'Jaal Brocade',
        description: 'All-over antique gold jaal brocade open sherwani layered over a crisp white kurta and churidar.',
        specs: [
          { label: 'Base Cloth', value: 'Woven Gold Jaal Brocade' },
          { label: 'Best For', value: 'Weddings & Festive Ceremonies' },
        ],
      },
      {
        id: 'wedding-white-textured-sherwani',
        imageNumber: 58,
        title: 'White Textured Ceremonial Sherwani',
        category: 'Bespoke Groom Sherwani',
        image: '/images/products/white-pearl-brooch-sherwani.jpg',
        badge: 'Ceremonial Ivory',
        description: 'Tonal textured ivory-white sherwani styled with a pearl chest brooch for grand wedding ceremonies.',
        specs: [
          { label: 'Collar', value: 'Structured Embroidered Stand Collar' },
          { label: 'Best For', value: 'Wedding Mandap & Reception' },
        ],
      },
      {
        id: 'wedding-cream-geometric-achkan',
        imageNumber: 59,
        title: 'Cream Geometric Woven Achkan',
        category: 'Aristocratic Achkan',
        image: '/images/products/cream-geometric-woven-achkan.jpg',
        badge: 'Geometric Weave',
        description: 'Self-woven geometric ivory achkan finished with antique brass buttons and clean ceremonial lines.',
        specs: [
          { label: 'Weave', value: 'Tonal Geometric Jacquard' },
          { label: 'Best For', value: 'Engagement & Daytime Wedding' },
        ],
      },
      {
        id: 'wedding-midnight-navy-zari-sherwani',
        imageNumber: 60,
        title: 'Midnight Navy Floral Zari Sherwani',
        category: 'Bespoke Groom Sherwani',
        image: '/images/products/midnight-navy-zari-sherwani.jpg',
        badge: 'Navy & Gold Zari',
        description: 'Deep navy tonal jacquard sherwani accented with antique gold floral zardozi at the collar, shoulder, and cuffs.',
        specs: [
          { label: 'Color', value: 'Midnight Navy with Gold Zari' },
          { label: 'Best For', value: 'Sangeet & Evening Reception' },
        ],
      },
      {
        id: 'wedding-ivory-pearl-sherwani',
        imageNumber: 61,
        title: 'Ivory Pearl-Work Collar Sherwani',
        category: 'Bespoke Groom Sherwani',
        image: '/images/products/ivory-pearl-embroidered-sherwani.jpg',
        badge: 'Pearl & Zari Craft',
        description: 'Textured ivory jacquard sherwani crafted with delicate pearl and zardozi work along the stand collar and sleeve cuffs.',
        specs: [
          { label: 'Detailing', value: 'Hand-Worked Pearl & Gold Thread' },
          { label: 'Best For', value: 'Wedding Ceremony & Trousseau' },
        ],
      },
    ],
  },

  // 6. CORPORATE UNIFORMS
  {
    id: 'corporate-uniforms',
    slug: 'corporate-uniforms',
    title: 'Corporate Uniforms',
    eyebrow: 'Institutional Workforce Apparel',
    pill: 'WORKFORCE APPAREL',
    subtitle: 'Executive suiting & workforce fleets',
    description:
      'Turnkey uniform programs with custom embroidery, durable industrial stitching, high-rub-fastness textiles, and bulk institutional supply across India.',
    heroImage: '/images/hero/hero-corporate-uniforms.png',
    desktopPosition: '75% 8%',
    mobilePosition: '74% 10%',
    sectionId: 'collection-corporate-uniforms',
    exploreRoute: '/corporate',
    highlights: [
      '7 Core Uniform Categories',
      'Reinforced Stitching',
      'Custom Logo Embroidery',
      'High Durability Cloth',
      'Pan-India Bulk Supply',
    ],
    specs: [
      { label: 'Categories', value: '7 Core Corporate & Hospitality Verticals' },
      { label: 'Sizing System', value: 'Standard XS–5XL + Made-to-Measure' },
      { label: 'Embroidery', value: 'Tajima Computerized Multi-Head' },
      { label: 'Order Capacity', value: '50 to 10,000+ Units per Batch' },
    ],
    gallery: [
      {
        id: 'corp-collared-tshirts',
        imageNumber: 26,
        title: 'Collared T-Shirts (Polo Neck)',
        category: 'T-Shirts',
        image: '/collections-images/26.png',
        badge: 'Collared Polo',
        description: 'Heavyweight 240 GSM combed cotton piqué collared polo t-shirts with anti-curl ribbed collars and custom logo embroidery.',
        specs: [
          { label: 'Style', value: 'Collared Polo Neck' },
          { label: 'Fabric', value: '100% Combed Cotton Piqué' },
        ],
      },
      {
        id: 'corp-round-neck-tshirts',
        imageNumber: 28,
        title: 'Round Neck T-Shirts (Without Collar)',
        category: 'T-Shirts',
        image: '/collections-images/28.png',
        badge: 'Without Collar',
        description: '180 GSM bio-washed round neck collarless cotton t-shirts engineered for tech teams, events, and corporate branding.',
        specs: [
          { label: 'Style', value: 'Round Neck (Without Collar)' },
          { label: 'Fabric', value: '100% Bio-Washed Combed Cotton' },
        ],
      },
      {
        id: 'corp-shirts-trousers',
        imageNumber: 25,
        title: 'Shirts & Trousers',
        category: 'Daily Office Uniforms',
        image: '/collections-images/25.png',
        badge: 'Easy Iron Finish',
        description: 'Durable daily office uniform shirts and coordinated trousers featuring high color fastness, precision logo embroidery, and sweat-absorbent weave.',
        specs: [
          { label: 'Blend', value: '65% Cotton, 35% Polyester Fine Twill' },
          { label: 'Stitch Quality', value: '18–20 Stitches per Inch' },
        ],
      },
      {
        id: 'corp-chef-coats',
        imageNumber: 30,
        title: 'Chef Coats',
        category: 'Culinary & Kitchen',
        image: '/collections-images/30.png',
        badge: 'Heat & Stain Resistant',
        description: 'Double-breasted professional chef jackets engineered with heat-deflecting heavy cotton twill, underarm ventilation eyelets, and thermometer pockets.',
        specs: [
          { label: 'Buttons', value: 'Removable Mushroom Cloth Knots' },
          { label: 'Ventilation', value: 'Underarm Mesh Cooling Vents' },
        ],
      },
      {
        id: 'corp-suits-blazers',
        imageNumber: 23,
        title: 'Suits & Blazers',
        category: 'Executive Suiting',
        image: '/collections-images/23.png',
        badge: 'Boardroom Grade',
        description: 'Refined corporate executive suits and institutional blazers crafted from wrinkle-recovery wool-rich blends with optional embroidered crests.',
        specs: [
          { label: 'Fabric', value: 'Poly-Wool Wrinkle-Resistant Blend' },
          { label: 'Wash Care', value: 'Dry Clean / Machine Gentle' },
        ],
      },
      {
        id: 'corp-hoodies-jackets',
        imageNumber: 27,
        title: 'Hoodies & Jackets',
        category: 'Tech & Winter Layering',
        image: '/collections-images/27.png',
        badge: '320 GSM Brushed Fleece',
        description: 'Premium brushed cotton fleece hoodies and structured corporate jackets with custom embroidered or printed enterprise branding.',
        specs: [
          { label: 'Material', value: 'Ring-Spun Cotton Fleece & Softshell' },
          { label: 'Branding', value: 'High-Density Embroidery / Screen Print' },
        ],
      },
      {
        id: 'corp-hospitality',
        imageNumber: 31,
        title: 'Hospitality Uniforms (Hotels, Car & Bike Valet)',
        category: 'Hospitality & Mobility',
        image: '/collections-images/hotel-uniforms.webp',
        badge: 'Hotels, Valet & Fleet',
        description: 'Tailored hospitality uniforms for hotels, front-desk concierge, car & bike valet teams, and service fleets—built for stain resistance and all-day mobility.',
        specs: [
          { label: 'Coverage', value: 'Hotels, Car & Bike Valet, Concierge' },
          { label: 'Fabric', value: 'Durable Stain-Resistant Poly-Cotton Twill' },
        ],
      },
    ],
  },

  // 7. CUSTOM TAILORINGS
  {
    id: 'custom-tailorings',
    slug: 'custom-tailorings',
    title: 'Custom Tailorings',
    eyebrow: 'Bespoke Made-to-Measure Sartorial Discipline',
    pill: 'MADE TO MEASURE',
    subtitle: 'Precision made-to-measure discipline',
    description:
      'Over 35 individual anatomical measurements taken in our Bengaluru salon. Crafted with split-yoke shirting, side waist adjusters, and bespoke hand-finishing.',
    heroImage: '/images/hero/hero-custom-tailoring.png',
    desktopPosition: '76% 8%',
    mobilePosition: '75% 10%',
    sectionId: 'collection-custom-tailorings',
    exploreRoute: '/tailoring',
    highlights: [
      '35+ Precise Anatomical Measurements',
      'Split-Yoke Handcrafted Shirting with Removable Collar Stays',
      'English Pleated Trousers with Brass Side Waist Adjusters',
      'Curtain Waistband & Hand-Tacked Pocket Welts',
      'Direct Cloth-to-Garment Consultation on B.V.K. Iyengar Road',
    ],
    specs: [
      { label: 'Craftsmanship Tradition', value: 'Bengaluru Atelier Est. 1979' },
      { label: 'Pattern Creation', value: 'Individual Hand-Drafted Paper Pattern' },
      { label: 'Custom Details', value: 'Monogramming, Contrast Thread, Horn Buttons' },
      { label: 'Turnaround Time', value: 'Standard 7–10 Days / Express Available' },
    ],
    gallery: [
      {
        id: 'tailor-master',
        imageNumber: 3,
        title: 'Shirts & Trousers — Custom Tailoring Master',
        category: 'Made-to-Measure Master',
        image: '/collections-images/3.png',
        badge: 'Individual Pattern',
        description: 'Complete sartorial shirting and trousering system. Built around your unique shoulder slope, posture, and waistline comfort.',
        specs: [
          { label: 'Patterning', value: 'Bespoke Cut Pattern for Every Client' },
          { label: 'Fabric Choice', value: 'Raymond, Linen Club, Italian Giza Cotton' },
        ],
      },
      {
        id: 'tailor-dress-shirt',
        imageNumber: 15,
        title: 'Made-to-Measure Formal Shirt',
        category: 'Bespoke Shirting',
        image: '/collections-images/15.png',
        badge: 'Split Yoke & Mother-of-Pearl',
        description: 'Cut from high-count 2-ply cotton with split shoulder yoke, single-needle French side seams, reinforced side gussets, and removable brass collar stays.',
        specs: [
          { label: 'Seam Technique', value: 'Single-Needle French Seams' },
          { label: 'Collar Options', value: 'Cutaway, Semi-Spread, Button-Down' },
        ],
      },
      {
        id: 'tailor-trouser',
        imageNumber: 16,
        title: 'Tailored Formal Trouser',
        category: 'Custom Trousering',
        image: '/collections-images/16.png',
        badge: 'Side Adjusters & Pleats',
        description: 'Classic bespoke trouser featuring brass side adjusters (eliminating belt bulk), English forward pleats, after-dinner split waistband, and heel guard tape.',
        specs: [
          { label: 'Waistband', value: 'Extended Tab with Internal Curtain Grip' },
          { label: 'Hardware', value: 'Solid Brass Buckle Side Adjusters' },
        ],
      },
      {
        id: 'tailor-waistcoat',
        imageNumber: 19,
        title: 'Classic Tailored Waistcoat',
        category: 'Custom Vest',
        image: '/collections-images/19.png',
        badge: 'Back Cinch Buckle',
        description: 'Contoured formal vest tailored to complement suit trousers and shirts with precise chest drape and custom pocket welts.',
        specs: [
          { label: 'Back Adjuster', value: 'Functional Cinch Strap with Buckle' },
          { label: 'Pockets', value: 'Lower Watch Welts & Breast Welts' },
        ],
      },
      {
        id: 'tailor-suit-cut',
        imageNumber: 11,
        title: 'Savile Double-Breasted 6x2 Suit',
        category: 'Full Canvas Suiting',
        image: '/collections-images/11.png',
        badge: 'Floating Horsehair Canvas',
        description: 'The crowning achievement of bespoke suiting, crafted from hand-selected wool worsteds to client specifications.',
        specs: [
          { label: 'Canvas', value: 'Natural Horsehair Chest Piece' },
          { label: 'Buttonholes', value: 'Hand-Cut & Hand-Stitched Milanese' },
        ],
      },
      {
        id: 'tailor-modi-vest',
        imageNumber: 17,
        title: 'Custom Modi Coat',
        category: 'Bespoke Stand-Collar',
        image: '/collections-images/17.png',
        badge: 'Mandarin Collar Tailoring',
        description: 'Individually drafted stand-collar jacket fitted cleanly over formal shirting with hand-set chest pockets.',
        specs: [
          { label: 'Collar Setting', value: 'Ergonomic Curved Stand Collar' },
          { label: 'Finishing', value: 'Hand-Finished Blind Hem' },
        ],
      },
    ],
  },
];

export function getHeroCollectionById(id: string): HeroCollectionSlide | undefined {
  return HERO_COLLECTIONS.find((c) => c.id === id || c.slug === id);
}

export function getAllGalleryItems(): CollectionGalleryItem[] {
  const all: CollectionGalleryItem[] = [];
  HERO_COLLECTIONS.forEach((col) => {
    col.gallery.forEach((item) => {
      if (!all.some((existing) => existing.imageNumber === item.imageNumber && existing.title === item.title)) {
        all.push(item);
      }
    });
  });
  return all;
}
