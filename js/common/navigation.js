/* ==========================================================================
   YAAVUM Admin Panel — Central Store, Seed Data & Shared Utilities
   (js/common/navigation.js)

   Provides:
   - YAAVUMStore: localStorage-persisted state mirroring the blueprint schema
     (Section 4, 5, 6, 7, 9, 10, 13.2, 14, 15, 17, 19)
   - Rich Tamil Nadu-first demo data (Chennai, Coimbatore, Madurai, Trichy,
     Salem, Thanjavur, Tirunelveli)
   - All 16 Explore Events categories (bilingual EN + TA)
   - All 12 Explore Services groups with pricing models & sub-services
   - Pure SVG chart helpers (line/area, grouped bar, donut) with zero CDN deps
   - Toast notifications, CSV export, currency/date formatters, audit logger
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'yaavum_admin_state_v1';

  const TN_DISTRICTS = [
    'Chennai',
    'Coimbatore',
    'Madurai',
    'Tiruchirappalli',
    'Salem',
    'Thanjavur',
    'Tirunelveli',
    'Erode',
    'Vellore',
    'Kanchipuram'
  ];

  const VERIFICATION_TIERS = [
    'Unverified',
    'Contact Verified',
    'Documents Reviewed',
    'Platform Partner'
  ];

  const CUSTOMER_SEGMENTS = [
    'Individuals & families',
    'Institutions & education providers',
    'Businesses',
    'Community / religious organisers'
  ];

  const PRICING_MODELS = [
    'Starting Price',
    'Per Plate',
    'Per Hour',
    'Per Vehicle',
    'Per Event',
    'Package Price',
    'Quotation-Only'
  ];

  function createSeedData() {
    return {
      // 16 Main Event Categories (Blueprint Section 4.1)
      events: [
        {
          id: 'evt-01', name: 'Marriage & Wedding', tamil: 'திருமணம்', slug: 'marriage-wedding',
          examples: 'Engagement, wedding, reception, anniversary, pre/post-wedding shoots, Tamil, Christian & Muslim wedding functions',
          services: ['Venue & accommodation', 'Catering & food', 'Decoration & stage', 'Photography & videography', 'Beautician & makeup', 'Flower & floral', 'Transportation', 'Music & entertainment', 'Rental & equipment', 'Printing & gifts'],
          tags: ['family', 'traditional', 'multi-day'], enquiriesCount: 142, active: true, sensitive: false
        },
        {
          id: 'evt-02', name: 'Pregnancy & Baby', tamil: 'வளைகாப்பு & குழந்தைகள்', slug: 'pregnancy-baby',
          examples: 'Valaikappu, seemantham, baby shower, naming, cradle, annaprasanam, ear piercing, first haircut & first birthday',
          services: ['Venue & accommodation', 'Catering & food', 'Decoration & stage', 'Photography & videography', 'Beautician & makeup', 'Flower & floral', 'Rental & equipment', 'Printing & gifts'],
          tags: ['family', 'traditional', 'milestone'], enquiriesCount: 64, active: true, sensitive: false
        },
        {
          id: 'evt-03', name: 'Puberty Ceremony', tamil: 'மஞ்சள் நீராட்டு விழா', slug: 'puberty-ceremony',
          examples: 'Manjal neerattu, sadangu, ritu kala and seer varisai functions',
          services: ['Venue & accommodation', 'Catering & food', 'Decoration & stage', 'Photography & videography', 'Beautician & makeup', 'Flower & floral', 'Music & entertainment'],
          tags: ['traditional', 'family', 'tamil'], enquiriesCount: 38, active: true, sensitive: false
        },
        {
          id: 'evt-04', name: 'Birthday & Personal', tamil: 'பிறந்தநாள் விழா', slug: 'birthday-personal',
          examples: 'Children and milestone birthdays, surprise parties, theme celebrations and personal milestones',
          services: ['Venue & accommodation', 'Catering & food', 'Decoration & stage', 'Photography & videography', 'Music & entertainment', 'Rental & equipment'],
          tags: ['family', 'celebration'], enquiriesCount: 79, active: true, sensitive: false
        },
        {
          id: 'evt-05', name: 'House & Property', tamil: 'கிரகப்பிரவேசம்', slug: 'house-property',
          examples: 'Bhoomi pooja, housewarming, shop/office/factory opening and property handover',
          services: ['Catering & food', 'Decoration & stage', 'Photography & videography', 'Flower & floral', 'Rental & equipment', 'Ritual & specialist services'],
          tags: ['traditional', 'property', 'family'], enquiriesCount: 51, active: true, sensitive: false
        },
        {
          id: 'evt-06', name: 'Religious & Spiritual', tamil: 'ஆன்மீக நிகழ்வுகள்', slug: 'religious-spiritual',
          examples: 'Homam, pooja, temple events, bhajan, yagam and annadhanam',
          services: ['Catering & food', 'Flower & floral', 'Music & entertainment', 'Rental & equipment', 'Ritual & specialist services'],
          tags: ['community', 'traditional', 'spiritual'], enquiriesCount: 44, active: true, sensitive: false
        },
        {
          id: 'evt-07', name: 'Tamil Festivals', tamil: 'தமிழர் திருவிழாக்கள்', slug: 'tamil-festivals',
          examples: 'Pongal, Tamil New Year, Deepavali, Karthigai Deepam, Aadi events, temple festivals and local celebrations',
          services: ['Music & entertainment', 'Flower & floral', 'Rental & equipment', 'Catering & food', 'Decoration & stage'],
          tags: ['tamil', 'community', 'seasonal'], enquiriesCount: 36, active: true, sensitive: false
        },
        {
          id: 'evt-08', name: 'Muslim Functions', tamil: 'இஸ்லாமிய நிகழ்வுகள்', slug: 'muslim-functions',
          examples: 'Nikah, walima, aqiqah, Ramadan iftar, Eid gatherings and related functions',
          services: ['Venue & accommodation', 'Catering & food', 'Decoration & stage', 'Photography & videography', 'Flower & floral', 'Transportation'],
          tags: ['community', 'family', 'religious'], enquiriesCount: 29, active: true, sensitive: false
        },
        {
          id: 'evt-09', name: 'Christian Functions', tamil: 'கிறிஸ்தவ நிகழ்வுகள்', slug: 'christian-functions',
          examples: 'Baptism, communion, confirmation, church wedding, Christmas, Easter and church events',
          services: ['Venue & accommodation', 'Catering & food', 'Decoration & stage', 'Photography & videography', 'Flower & floral', 'Music & entertainment'],
          tags: ['community', 'family', 'religious'], enquiriesCount: 31, active: true, sensitive: false
        },
        {
          id: 'evt-10', name: 'Funeral & Mourning', tamil: 'இறுதிச் சடங்கு சேவைகள்', slug: 'funeral-mourning',
          examples: 'Urgent funeral arrangements, transport, freezer box, hall, rituals, burial/cremation coordination and memorial services',
          services: ['Funeral support services', 'Transportation', 'Rental & equipment', 'Flower & floral', 'Ritual & specialist services', 'Catering & food'],
          tags: ['urgent', 'sensitive', 'dignity-workflow'], enquiriesCount: 27, active: true, sensitive: true
        },
        {
          id: 'evt-11', name: 'Education & Academic', tamil: 'கல்வி நிறுவன விழாக்கள்', slug: 'education-academic',
          examples: 'Annual day, freshers, farewell, graduation, convocation, symposium and sports day',
          services: ['Venue & accommodation', 'Decoration & stage', 'Music & entertainment', 'Photography & videography', 'Catering & food', 'Transportation', 'Printing & gifts'],
          tags: ['institution', 'large-scale'], enquiriesCount: 33, active: true, sensitive: false
        },
        {
          id: 'evt-12', name: 'Corporate & Business', tamil: 'வணிக நிகழ்வுகள்', slug: 'corporate-business',
          examples: 'Inauguration, launch, conference, annual day, dealer meet, team outing and exhibitions',
          services: ['Venue & accommodation', 'Decoration & stage', 'Printing & gifts', 'Catering & food', 'Photography & videography', 'Transportation'],
          tags: ['corporate', 'b2b'], enquiriesCount: 41, active: true, sensitive: false
        },
        {
          id: 'evt-13', name: 'Entertainment', tamil: 'பொழுதுபோக்கு நிகழ்வுகள்', slug: 'entertainment',
          examples: 'Concerts, orchestra, DJ, dance, theatre, comedy, fashion and cultural programmes',
          services: ['Music & entertainment', 'Decoration & stage', 'Rental & equipment', 'Photography & videography', 'Venue & accommodation'],
          tags: ['cultural', 'public'], enquiriesCount: 22, active: true, sensitive: false
        },
        {
          id: 'evt-14', name: 'Family & Social', tamil: 'குடும்ப ஒன்றுகூடல்', slug: 'family-social',
          examples: 'Family get-together, reunion, retirement, welcome, farewell and house parties',
          services: ['Venue & accommodation', 'Catering & food', 'Photography & videography', 'Decoration & stage', 'Rental & equipment'],
          tags: ['family', 'social'], enquiriesCount: 28, active: true, sensitive: false
        },
        {
          id: 'evt-15', name: 'Government & Public', tamil: 'பொது நிகழ்வுகள்', slug: 'government-public',
          examples: 'Public meetings, awareness programmes, camps, NGO and community events',
          services: ['Rental & equipment', 'Music & entertainment', 'Printing & gifts', 'Catering & food', 'Transportation'],
          tags: ['public', 'ngo'], enquiriesCount: 14, active: true, sensitive: false
        },
        {
          id: 'evt-16', name: 'Traditional Tamil Functions', tamil: 'பாரம்பரிய தமிழ் சடங்குகள்', slug: 'traditional-tamil-functions',
          examples: 'Sashtiabdapoorthi, sadabhishekam, nichayathartham, kanakabhishekam and regional ceremonies',
          services: ['Venue & accommodation', 'Catering & food', 'Flower & floral', 'Music & entertainment', 'Ritual & specialist services', 'Photography & videography'],
          tags: ['tamil', 'traditional', 'overlapping'], enquiriesCount: 25, active: true, sensitive: false
        }
      ],

      // 12 Service Groups (Blueprint Section 4.2)
      services: [
        {
          id: 'srv-01', order: 1, name: 'Venue & accommodation', tamil: 'மண்டபம் & தங்குமிடம்',
          subServices: ['Marriage halls', 'Convention centres', 'Party halls', 'Auditoriums', 'Outdoor venues', 'Resorts'],
          pricingModel: 'Per Event', activeVendors: 24, enquiriesCount: 118, active: true, urgentCapable: false
        },
        {
          id: 'srv-02', order: 2, name: 'Catering & food', tamil: 'சமையல் & உணவு சேவை',
          subServices: ['Wedding catering', 'Buffet', 'Traditional meals', 'Snacks', 'Live counters', 'Sweets & beverages'],
          pricingModel: 'Per Plate', activeVendors: 31, enquiriesCount: 146, active: true, urgentCapable: false
        },
        {
          id: 'srv-03', order: 3, name: 'Decoration & stage', tamil: 'மேடை அலங்காரம்',
          subServices: ['Stage decoration', 'Wedding decor', 'Balloon decor', 'Entrance decor', 'Mandapam', 'Lighting decor'],
          pricingModel: 'Starting Price', activeVendors: 22, enquiriesCount: 94, active: true, urgentCapable: false
        },
        {
          id: 'srv-04', order: 4, name: 'Photography & videography', tamil: 'புகைப்படம் & வீடியோ',
          subServices: ['Candid photography', 'Traditional photography', 'Videography', 'Drone coverage', 'Albums', 'Live streaming'],
          pricingModel: 'Package Price', activeVendors: 29, enquiriesCount: 112, active: true, urgentCapable: false
        },
        {
          id: 'srv-05', order: 5, name: 'Beautician & makeup', tamil: 'மணப்பெண் அலங்காரம்',
          subServices: ['Bridal makeup', 'Grooming', 'Hairstyling', 'Family makeup', 'Salon services'],
          pricingModel: 'Package Price', activeVendors: 19, enquiriesCount: 68, active: true, urgentCapable: false
        },
        {
          id: 'srv-06', order: 6, name: 'Transportation', tamil: 'போக்குவரத்து சேவை',
          subServices: ['Cars', 'Vans', 'Buses', 'Tempo travellers', 'Luxury vehicles', 'Guest pickup/drop'],
          pricingModel: 'Per Vehicle', activeVendors: 17, enquiriesCount: 56, active: true, urgentCapable: true
        },
        {
          id: 'srv-07', order: 7, name: 'Music & entertainment', tamil: 'இசை & பொழுதுபோக்கு',
          subServices: ['Nadaswaram', 'Live band', 'Orchestra', 'DJ', 'Sound system', 'Emcee & performers'],
          pricingModel: 'Per Event', activeVendors: 21, enquiriesCount: 61, active: true, urgentCapable: false
        },
        {
          id: 'srv-08', order: 8, name: 'Rental & equipment', tamil: 'பந்தல் & பொருட்கள் வாடகை',
          subServices: ['Chairs & tables', 'Shamiana/tents', 'Fans & coolers', 'Generators', 'Lighting', 'Dining equipment'],
          pricingModel: 'Quotation-Only', activeVendors: 18, enquiriesCount: 59, active: true, urgentCapable: true
        },
        {
          id: 'srv-09', order: 9, name: 'Flower & floral', tamil: 'பூ & மாலை அலங்காரம்',
          subServices: ['Garlands', 'Bouquets', 'Stage flowers', 'Entrance arrangements', 'Floral installations'],
          pricingModel: 'Starting Price', activeVendors: 16, enquiriesCount: 49, active: true, urgentCapable: true
        },
        {
          id: 'srv-10', order: 10, name: 'Printing & gifts', tamil: 'அச்சு & பரிசு பொருட்கள்',
          subServices: ['Invitation cards', 'Digital invitations', 'Banners & signage', 'Return gifts', 'Customised gifts'],
          pricingModel: 'Quotation-Only', activeVendors: 14, enquiriesCount: 38, active: true, urgentCapable: false
        },
        {
          id: 'srv-11', order: 11, name: 'Ritual & specialist services', tamil: 'புரோகிதம் & சடங்கு சேவை',
          subServices: ['Priests & astrologers', 'Religious specialists', 'Cultural ceremony guides'],
          pricingModel: 'Starting Price', activeVendors: 11, enquiriesCount: 34, active: true, urgentCapable: true
        },
        {
          id: 'srv-12', order: 12, name: 'Funeral support services', tamil: 'இறுதிச் சடங்கு உதவி',
          subServices: ['Freezer box', 'Hearse/ambulance', 'Funeral supplies', 'Hall/tent/chairs'],
          pricingModel: 'Quotation-Only', activeVendors: 8, enquiriesCount: 27, active: true, urgentCapable: true
        }
      ],

      // Vendors (Blueprint Section 6, 9, 10)
      vendors: [
        {
          id: 'VND-1001', businessName: 'Sri Andal Thirumana Mandapam', owner: 'R. Sundaram',
          phone: '+91 98401 11223', email: 'bookings@sriandalhall.in', district: 'Chennai', locality: 'Mylapore',
          services: ['Venue & accommodation', 'Catering & food'],
          pricingModel: 'Per Event', startingPrice: 125000, status: 'Approved',
          verificationTier: 'Platform Partner', rating: 4.8, reviewsCount: 52,
          leadsReceived: 48, responseRate: 96, avgResponseMins: 28,
          profileComplete: 98, urgentOptIn: false, joinedAt: '2026-08-12',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'AC hall capacity 650 seated, dining 250. Offers in-house traditional vegetarian catering.'
        },
        {
          id: 'VND-1002', businessName: 'Kongu Virundhu Caterers', owner: 'K. Palanisamy',
          phone: '+91 98422 33445', email: 'hello@konguvirundhu.in', district: 'Coimbatore', locality: 'RS Puram',
          services: ['Catering & food'],
          pricingModel: 'Per Plate', startingPrice: 380, status: 'Approved',
          verificationTier: 'Documents Reviewed', rating: 4.7, reviewsCount: 39,
          leadsReceived: 62, responseRate: 92, avgResponseMins: 35,
          profileComplete: 95, urgentOptIn: false, joinedAt: '2026-08-20',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'Specialises in banana-leaf weddings, valaikappu feasts, and corporate buffets.'
        },
        {
          id: 'VND-1003', businessName: 'Meenakshi Royal Decors & Mandap', owner: 'M. Selvakumar',
          phone: '+91 98431 55678', email: 'info@meenakshidecors.in', district: 'Madurai', locality: 'Anna Nagar',
          services: ['Decoration & stage', 'Flower & floral'],
          pricingModel: 'Starting Price', startingPrice: 45000, status: 'Approved',
          verificationTier: 'Documents Reviewed', rating: 4.6, reviewsCount: 28,
          leadsReceived: 39, responseRate: 88, avgResponseMins: 54,
          profileComplete: 90, urgentOptIn: false, joinedAt: '2026-09-02',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'Traditional jasmine/lotus garlands and contemporary reception stage lighting.'
        },
        {
          id: 'VND-1004', businessName: 'Chola Frames Studio', owner: 'V. Aravind',
          phone: '+91 97901 66778', email: 'studio@cholaframes.com', district: 'Thanjavur', locality: 'Medical College Rd',
          services: ['Photography & videography'],
          pricingModel: 'Package Price', startingPrice: 65000, status: 'Approved',
          verificationTier: 'Platform Partner', rating: 4.9, reviewsCount: 44,
          leadsReceived: 41, responseRate: 95, avgResponseMins: 22,
          profileComplete: 100, urgentOptIn: false, joinedAt: '2026-09-08',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'Candid + traditional coverage, drone licensed, 4K live streaming for diaspora families.'
        },
        {
          id: 'VND-1005', businessName: 'Kaveri Bridal Makeovers', owner: 'S. Priya Dharshini',
          phone: '+91 98409 88776', email: 'priya@kaveribridal.in', district: 'Tiruchirappalli', locality: 'Thillai Nagar',
          services: ['Beautician & makeup'],
          pricingModel: 'Package Price', startingPrice: 18000, status: 'Pending Review',
          verificationTier: 'Contact Verified', rating: 0, reviewsCount: 0,
          leadsReceived: 0, responseRate: 0, avgResponseMins: 0,
          profileComplete: 82, urgentOptIn: false, joinedAt: '2026-12-17',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: false, addressProof: true, portfolioReviewed: false },
          notes: 'Awaiting portfolio watermark check and ownership confirmation.'
        },
        {
          id: 'VND-1006', businessName: 'Thiruvalluvar Travels & Coaches', owner: 'P. Murugan',
          phone: '+91 94440 22334', email: 'fleet@tvtravels.in', district: 'Chennai', locality: 'Guindy',
          services: ['Transportation'],
          pricingModel: 'Per Vehicle', startingPrice: 4500, status: 'Approved',
          verificationTier: 'Documents Reviewed', rating: 4.5, reviewsCount: 31,
          leadsReceived: 34, responseRate: 84, avgResponseMins: 48,
          profileComplete: 91, urgentOptIn: true, joinedAt: '2026-09-19',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'Fleet includes 20 AC Tempo Travellers, luxury sedans, and 24x7 urgent transfer vehicles.'
        },
        {
          id: 'VND-1007', businessName: 'Shanti Care Funeral Support', owner: 'D. Karthikeyan',
          phone: '+91 94431 90901', email: 'desk@shanticaretn.in', district: 'Chennai', locality: 'T. Nagar',
          services: ['Funeral support services', 'Transportation', 'Rental & equipment'],
          pricingModel: 'Quotation-Only', startingPrice: 0, status: 'Approved',
          verificationTier: 'Documents Reviewed', rating: 4.9, reviewsCount: 19,
          leadsReceived: 23, responseRate: 98, avgResponseMins: 11,
          profileComplete: 96, urgentOptIn: true, joinedAt: '2026-09-25',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'Explicitly opted into urgent funeral enquiries; 24x7 phone response & transport permit verified.'
        },
        {
          id: 'VND-1008', businessName: 'Isai Oli Nadaswaram & Orchestra', owner: 'N. Shanmugam',
          phone: '+91 98421 44112', email: 'isaioli@gmail.com', district: 'Madurai', locality: 'KK Nagar',
          services: ['Music & entertainment'],
          pricingModel: 'Per Event', startingPrice: 22000, status: 'Approved',
          verificationTier: 'Contact Verified', rating: 4.4, reviewsCount: 16,
          leadsReceived: 19, responseRate: 79, avgResponseMins: 92,
          profileComplete: 84, urgentOptIn: false, joinedAt: '2026-10-05',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: false, addressProof: true, portfolioReviewed: true },
          notes: 'Traditional Nadaswaram troupe + evening light music orchestra.'
        },
        {
          id: 'VND-1009', businessName: 'Yercaud Shamiana & Generators', owner: 'T. Vignesh',
          phone: '+91 99442 77881', email: 'vignesh.rentals@gmail.com', district: 'Salem', locality: 'Five Roads',
          services: ['Rental & equipment'],
          pricingModel: 'Quotation-Only', startingPrice: 0, status: 'Pending Review',
          verificationTier: 'Contact Verified', rating: 0, reviewsCount: 0,
          leadsReceived: 0, responseRate: 0, avgResponseMins: 0,
          profileComplete: 76, urgentOptIn: false, joinedAt: '2026-12-18',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: false, portfolioReviewed: false },
          notes: 'Needs updated address proof before listing approval.'
        },
        {
          id: 'VND-1010', businessName: 'Nellai Press & Return Gifts', owner: 'A. Balasubramanian',
          phone: '+91 94432 55009', email: 'orders@nellaipress.in', district: 'Tirunelveli', locality: 'Palayamkottai',
          services: ['Printing & gifts'],
          pricingModel: 'Quotation-Only', startingPrice: 0, status: 'Approved',
          verificationTier: 'Documents Reviewed', rating: 4.6, reviewsCount: 22,
          leadsReceived: 21, responseRate: 90, avgResponseMins: 42,
          profileComplete: 92, urgentOptIn: false, joinedAt: '2026-10-14',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: true },
          notes: 'Bilingual Tamil/English wedding cards, banners, and eco-friendly thamboolam gift bags.'
        },
        {
          id: 'VND-1011', businessName: 'Covai Sound & Stage Lights', owner: 'J. Rajesh',
          phone: '+91 98940 31122', email: 'rajesh@covaisound.in', district: 'Coimbatore', locality: 'Peelamedu',
          services: ['Music & entertainment', 'Rental & equipment'],
          pricingModel: 'Per Event', startingPrice: 35000, status: 'Suspended',
          verificationTier: 'Unverified', rating: 3.1, reviewsCount: 9,
          leadsReceived: 17, responseRate: 41, avgResponseMins: 260,
          profileComplete: 68, urgentOptIn: false, joinedAt: '2026-10-22',
          docs: { phoneOtp: true, emailVerified: false, gstOrUdyam: false, addressProof: false, portfolioReviewed: false },
          notes: 'Temporarily suspended after 2 repeated no-response complaints & unverified equipment claim.'
        },
        {
          id: 'VND-1012', businessName: 'Vaigai Urgent Memorial Services', owner: 'G. Muthuvel',
          phone: '+91 94421 60602', email: 'support@vaigaimemorial.in', district: 'Madurai', locality: 'Tallakulam',
          services: ['Funeral support services', 'Flower & floral'],
          pricingModel: 'Quotation-Only', startingPrice: 0, status: 'Pending Review',
          verificationTier: 'Contact Verified', rating: 0, reviewsCount: 0,
          leadsReceived: 0, responseRate: 0, avgResponseMins: 0,
          profileComplete: 88, urgentOptIn: true, joinedAt: '2026-12-19',
          docs: { phoneOtp: true, emailVerified: true, gstOrUdyam: true, addressProof: true, portfolioReviewed: false },
          notes: 'Pending final transport permit verification for hearse service under Section 10 rules.'
        }
      ],

      // Customers (Blueprint Section 3 & 5.2)
      customers: [
        {
          id: 'CUS-2001', name: 'Anitha Krishnan', phone: '+91 98402 45123', email: 'anitha.k@example.com',
          segment: 'Individuals & families', district: 'Chennai', language: 'EN / TA',
          enquiries: 5, bookings: 2, status: 'Active', consentAt: '2026-10-03 10:15',
          joinedAt: '2026-10-03', lastActive: '2026-12-19',
          history: ['Wedding Hall Enquiry — Chennai (Confirmed)', 'Catering Quote — Mylapore (Responded)']
        },
        {
          id: 'CUS-2002', name: 'Senthil Murugan', phone: '+91 98422 88210', email: 'senthil.m@example.com',
          segment: 'Individuals & families', district: 'Coimbatore', language: 'TA',
          enquiries: 3, bookings: 1, status: 'Active', consentAt: '2026-10-18 14:40',
          joinedAt: '2026-10-18', lastActive: '2026-12-18',
          history: ['Valaikappu Catering — RS Puram (Confirmed)', 'Floral Decor — Peelamedu (Awaiting Vendor)']
        },
        {
          id: 'CUS-2003', name: 'PSG Tech Cultural Committee', phone: '+91 422 257 2177', email: 'events@psgtech-demo.edu.in',
          segment: 'Institutions & education providers', district: 'Coimbatore', language: 'EN',
          enquiries: 6, bookings: 3, status: 'Active', consentAt: '2026-09-22 09:30',
          joinedAt: '2026-09-22', lastActive: '2026-12-17',
          history: ['Annual Day Sound & Stage (Completed)', 'Convocation Photography (Quotation Sent)']
        },
        {
          id: 'CUS-2004', name: 'Lakshmi Narayanan', phone: '+91 98431 71029', email: 'lakshmi.n@example.com',
          segment: 'Individuals & families', district: 'Madurai', language: 'TA',
          enquiries: 2, bookings: 0, status: 'Active', consentAt: '2026-11-11 18:05',
          joinedAt: '2026-11-11', lastActive: '2026-12-19',
          history: ['Manjal Neerattu Venue & Decor (Responded)']
        },
        {
          id: 'CUS-2005', name: 'Zoho Regional Ops (Demo)', phone: '+91 44 6744 7000', email: 'ops-events@corporate-demo.in',
          segment: 'Businesses', district: 'Chennai', language: 'EN',
          enquiries: 8, bookings: 4, status: 'Active', consentAt: '2026-09-10 11:12',
          joinedAt: '2026-09-10', lastActive: '2026-12-19',
          history: ['Dealer Meet Venue & Catering (Completed)', 'Product Launch AV & Printing (Confirmed)']
        },
        {
          id: 'CUS-2006', name: 'Arulmigu Mariamman Trust', phone: '+91 94433 10203', email: 'trust@mariammantemple-demo.org',
          segment: 'Community / religious organisers', district: 'Thanjavur', language: 'TA',
          enquiries: 4, bookings: 2, status: 'Active', consentAt: '2026-10-08 08:20',
          joinedAt: '2026-10-08', lastActive: '2026-12-15',
          history: ['Annadhanam Bulk Catering (Confirmed)', 'Temple Festival Sound & Lights (Completed)']
        },
        {
          id: 'CUS-2007', name: 'Deepak Raj', phone: '+91 97890 11239', email: 'deepak.r@example.com',
          segment: 'Individuals & families', district: 'Salem', language: 'EN / TA',
          enquiries: 2, bookings: 0, status: 'Flagged', consentAt: '2026-11-28 16:45',
          joinedAt: '2026-11-28', lastActive: '2026-12-14',
          history: ['Repeated duplicate enquiries reported by 2 vendors']
        },
        {
          id: 'CUS-2008', name: 'Meera Venkat', phone: '+91 94440 55412', email: 'meera.v@example.com',
          segment: 'Individuals & families', district: 'Tiruchirappalli', language: 'EN',
          enquiries: 1, bookings: 0, status: 'Deletion Requested', consentAt: '2026-11-04 12:00',
          joinedAt: '2026-11-04', lastActive: '2026-12-10',
          history: ['Submitted data deletion request under privacy policy (Section 5.2)']
        }
      ],

      // Enquiries (MVP Core Flow — Blueprint Section 5.1, 7, 10)
      enquiries: [
        {
          id: 'ENQ-5041', customer: 'Anitha Krishnan', customerPhone: '+91 98402 45123',
          eventType: 'Marriage & Wedding', service: 'Venue & accommodation',
          district: 'Chennai', locality: 'Mylapore', eventDate: '2027-02-14', guests: 550,
          budget: '₹1.2L – ₹1.8L', status: 'Responded', urgent: false,
          vendorsAssigned: ['Sri Andal Thirumana Mandapam'], responseMins: 24,
          consentLogged: true, createdAt: '2026-12-19 09:20',
          notes: 'Traditional Tamil wedding with morning muhurtham & evening reception. Dining hall needed for 2 batches.'
        },
        {
          id: 'ENQ-5042', customer: 'Callback Request (Private)', customerPhone: '+91 98408 •••41',
          eventType: 'Funeral & Mourning', service: 'Funeral support services',
          district: 'Chennai', locality: 'Adyar', eventDate: '2026-12-20', guests: 0,
          budget: 'Not disclosed', status: 'Urgent — Vendor Confirmed', urgent: true,
          vendorsAssigned: ['Shanti Care Funeral Support'], responseMins: 9,
          consentLogged: true, createdAt: '2026-12-20 07:15',
          notes: 'Minimal data collected per Section 10 dignity policy. Freezer box + transport requested urgently. No promotional follow-ups allowed.'
        },
        {
          id: 'ENQ-5043', customer: 'Senthil Murugan', customerPhone: '+91 98422 88210',
          eventType: 'Pregnancy & Baby', service: 'Flower & floral',
          district: 'Coimbatore', locality: 'Peelamedu', eventDate: '2027-01-10', guests: 120,
          budget: '₹20,000 – ₹35,000', status: 'Awaiting Vendor', urgent: false,
          vendorsAssigned: ['Meenakshi Royal Decors & Mandap'], responseMins: null,
          consentLogged: true, createdAt: '2026-12-19 16:40',
          notes: 'Valaikappu home backdrop, fresh jasmine garlands and entrance arch.'
        },
        {
          id: 'ENQ-5044', customer: 'PSG Tech Cultural Committee', customerPhone: '+91 422 257 2177',
          eventType: 'Education & Academic', service: 'Photography & videography',
          district: 'Coimbatore', locality: 'Peelamedu', eventDate: '2027-01-24', guests: 1200,
          budget: '₹70,000 – ₹1L', status: 'Quotation Sent', urgent: false,
          vendorsAssigned: ['Chola Frames Studio'], responseMins: 32,
          consentLogged: true, createdAt: '2026-12-18 11:05',
          notes: 'Convocation multi-camera coverage with live YouTube stream and quick press stills.'
        },
        {
          id: 'ENQ-5045', customer: 'Lakshmi Narayanan', customerPhone: '+91 98431 71029',
          eventType: 'Puberty Ceremony', service: 'Decoration & stage',
          district: 'Madurai', locality: 'Anna Nagar', eventDate: '2027-01-18', guests: 280,
          budget: '₹40,000 – ₹60,000', status: 'Responded', urgent: false,
          vendorsAssigned: ['Meenakshi Royal Decors & Mandap'], responseMins: 46,
          consentLogged: true, createdAt: '2026-12-18 14:22',
          notes: 'Manjal neerattu traditional floral stage with peacock motif and lighting.'
        },
        {
          id: 'ENQ-5046', customer: 'Zoho Regional Ops (Demo)', customerPhone: '+91 44 6744 7000',
          eventType: 'Corporate & Business', service: 'Catering & food',
          district: 'Chennai', locality: 'OMR / Siruseri', eventDate: '2027-01-30', guests: 300,
          budget: '₹1.5L – ₹2.2L', status: 'Responded', urgent: false,
          vendorsAssigned: ['Kongu Virundhu Caterers'], responseMins: 31,
          consentLogged: true, createdAt: '2026-12-17 15:10',
          notes: 'South Indian & continental corporate buffet with live dosa counter.'
        },
        {
          id: 'ENQ-5047', customer: 'Arulmigu Mariamman Trust', customerPhone: '+91 94433 10203',
          eventType: 'Tamil Festivals', service: 'Music & entertainment',
          district: 'Thanjavur', locality: 'Old Bus Stand', eventDate: '2027-01-15', guests: 800,
          budget: '₹25,000 – ₹40,000', status: 'Awaiting Vendor', urgent: false,
          vendorsAssigned: ['Isai Oli Nadaswaram & Orchestra'], responseMins: null,
          consentLogged: true, createdAt: '2026-12-17 10:02',
          notes: 'Pongal temple festival morning Nadaswaram & evening folk percussion.'
        },
        {
          id: 'ENQ-5048', customer: 'Deepak Raj', customerPhone: '+91 97890 11239',
          eventType: 'Birthday & Personal', service: 'Rental & equipment',
          district: 'Salem', locality: 'Hasthampatti', eventDate: '2027-01-05', guests: 100,
          budget: 'Not disclosed', status: 'Overdue SLA', urgent: false,
          vendorsAssigned: ['Covai Sound & Stage Lights'], responseMins: null,
          consentLogged: true, createdAt: '2026-12-15 19:50',
          notes: 'No vendor reply after 24h — requires reassignment to active Salem rental vendor.'
        }
      ],

      // Phase 2/3 Bookings & Quotations Tracker (Blueprint Section 7)
      bookings: [
        {
          id: 'BKG-8011', enquiryId: 'ENQ-5041', quoteRef: 'QT-2026-104 (Rev 2)',
          customer: 'Anitha Krishnan', vendor: 'Sri Andal Thirumana Mandapam',
          eventType: 'Marriage & Wedding', district: 'Chennai', eventDate: '2027-02-14',
          amount: 145000, status: 'Confirmed', paymentStatus: 'Offline / Direct Agreement',
          updatedAt: '2026-12-19',
          timeline: [
            { step: 'Enquiry submitted with consent', time: '2026-12-19 09:20' },
            { step: 'Vendor sent Quotation Rev 1 (₹1,55,000)', time: '2026-12-19 09:44' },
            { step: 'Customer requested change (dining hall extension)', time: '2026-12-19 11:10' },
            { step: 'Confirmed Rev 2 (₹1,45,000) — direct vendor settlement', time: '2026-12-19 13:05' }
          ]
        },
        {
          id: 'BKG-8012', enquiryId: 'ENQ-5044', quoteRef: 'QT-2026-108 (Rev 1)',
          customer: 'PSG Tech Cultural Committee', vendor: 'Chola Frames Studio',
          eventType: 'Education & Academic', district: 'Coimbatore', eventDate: '2027-01-24',
          amount: 82000, status: 'Quotation Sent', paymentStatus: 'Not Applicable (Quote Stage)',
          updatedAt: '2026-12-18',
          timeline: [
            { step: 'Enquiry submitted by institution', time: '2026-12-18 11:05' },
            { step: 'Quotation Rev 1 uploaded (₹82,000)', time: '2026-12-18 11:37' }
          ]
        },
        {
          id: 'BKG-8013', enquiryId: 'ENQ-5029', quoteRef: 'QT-2026-091 (Rev 1)',
          customer: 'Zoho Regional Ops (Demo)', vendor: 'Kongu Virundhu Caterers',
          eventType: 'Corporate & Business', district: 'Chennai', eventDate: '2026-12-08',
          amount: 168000, status: 'Completed', paymentStatus: 'Settled Directly (Pilot)',
          updatedAt: '2026-12-09',
          timeline: [
            { step: 'Quotation accepted', time: '2026-11-20 15:00' },
            { step: 'Event completed (300 guests)', time: '2026-12-08 21:00' },
            { step: 'Verified review unlocked', time: '2026-12-09 10:00' }
          ]
        },
        {
          id: 'BKG-8014', enquiryId: 'ENQ-5033', quoteRef: 'QT-2026-095 (Rev 3)',
          customer: 'Arulmigu Mariamman Trust', vendor: 'Nellai Press & Return Gifts',
          eventType: 'Religious & Spiritual', district: 'Thanjavur', eventDate: '2027-01-14',
          amount: 34500, status: 'Change Requested', paymentStatus: 'Not Applicable (Quote Stage)',
          updatedAt: '2026-12-17',
          timeline: [
            { step: 'Quotation Rev 2 sent (₹32,000)', time: '2026-12-15 16:20' },
            { step: 'Trust requested Tamil font revision & +500 bags', time: '2026-12-17 09:40' }
          ]
        },
        {
          id: 'BKG-8015', enquiryId: 'ENQ-5018', quoteRef: 'QT-2026-083 (Rev 1)',
          customer: 'Senthil Murugan', vendor: 'Covai Sound & Stage Lights',
          eventType: 'Birthday & Personal', district: 'Coimbatore', eventDate: '2026-12-02',
          amount: 38000, status: 'Disputed', paymentStatus: 'Flagged for Ops Review',
          updatedAt: '2026-12-16',
          timeline: [
            { step: 'Vendor failed to confirm setup timing', time: '2026-12-01 18:00' },
            { step: 'Customer raised cancellation complaint', time: '2026-12-03 10:12' },
            { step: 'Escalated to support & vendor suspended', time: '2026-12-16 12:30' }
          ]
        }
      ],

      // Reviews & Moderation Queue (Blueprint Section 9)
      reviews: [
        {
          id: 'REV-301', vendor: 'Sri Andal Thirumana Mandapam', customer: 'Anitha Krishnan',
          rating: 5, verified: true, status: 'Approved', flagReason: null,
          date: '2026-12-16', comment: 'Clean mandapam, transparent hall inclusions, and prompt reply from Mr. Sundaram within 30 minutes.'
        },
        {
          id: 'REV-302', vendor: 'Kongu Virundhu Caterers', customer: 'Zoho Regional Ops (Demo)',
          rating: 5, verified: true, status: 'Approved', flagReason: null,
          date: '2026-12-10', comment: 'Punctual buffet setup for 300 guests. Traditional banana-leaf options were appreciated by everyone.'
        },
        {
          id: 'REV-303', vendor: 'Covai Sound & Stage Lights', customer: 'Senthil Murugan',
          rating: 1, verified: true, status: 'Flagged', flagReason: 'Off-platform Dispute',
          date: '2026-12-14', comment: 'Vendor stopped answering calls two days before our function. Had to arrange backup sound last minute.'
        },
        {
          id: 'REV-304', vendor: 'Meenakshi Royal Decors & Mandap', customer: 'Unverified Guest',
          rating: 5, verified: false, status: 'Pending', flagReason: 'Suspected Fake',
          date: '2026-12-18', comment: 'Best decorator in all of India! Call 99999XXXXX for instant 50% discount!'
        },
        {
          id: 'REV-305', vendor: 'Shanti Care Funeral Support', customer: 'Private Family Member',
          rating: 5, verified: true, status: 'Approved', flagReason: null,
          date: '2026-12-12', comment: 'Handled our urgent family situation with dignity, clear pricing, and compassionate staff.'
        },
        {
          id: 'REV-306', vendor: 'Chola Frames Studio', customer: 'Lakshmi Narayanan',
          rating: 4, verified: false, status: 'Pending', flagReason: null,
          date: '2026-12-19', comment: 'Very neat candid album previews. Album delivery took 4 extra days compared to initial estimate.'
        }
      ],

      // Support & Reported Cases (Blueprint Section 9 & 11)
      supportTickets: [
        {
          id: 'SUP-901', type: 'Complaint / No-show', subject: 'Backup sound needed after vendor no-response',
          party: 'Senthil Murugan vs Covai Sound', district: 'Coimbatore', priority: 'High', status: 'In Review', createdAt: '2026-12-16'
        },
        {
          id: 'SUP-902', type: 'Privacy / Deletion', subject: 'Account & contact deletion request (Section 5.2)',
          party: 'Meera Venkat', district: 'Tiruchirappalli', priority: 'Medium', status: 'Open', createdAt: '2026-12-14'
        },
        {
          id: 'SUP-903', type: 'Reported Listing', subject: 'Duplicate enquiry spam from account CUS-2007',
          party: '2 Vendors (Salem)', district: 'Salem', priority: 'Medium', status: 'Open', createdAt: '2026-12-18'
        },
        {
          id: 'SUP-904', type: 'Verification Help', subject: 'Transport permit re-upload for hearse listing',
          party: 'Vaigai Urgent Memorial Services', district: 'Madurai', priority: 'High', status: 'In Review', createdAt: '2026-12-19'
        }
      ],

      // Platform Settings (Blueprint Section 10, 14, 15, 19, 24)
      settings: {
        platformName: 'YAAVUM',
        tagline: 'The All-in-One Event & Vendor Marketplace',
        defaultLanguage: 'EN / TA (Bilingual)',
        supportPhone: '+91 44 4000 2026',
        supportEmail: 'support@yaavum.in',
        grievanceOfficer: 'Operations Lead (Pilot)',
        bookingMode: 'Enquiry-First (MVP)',
        activeDistricts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Thanjavur', 'Tirunelveli'],
        slaTargetMins: 60,
        requireConsentBeforeShare: true,
        funeralUrgentOptInOnly: true,
        funeralNoPromoMessages: true,
        funeralMinimalFieldsOnly: true,
        autoFlagSuspiciousLinks: true,
        manualVendorApproval: true,
        showIndicativePriceDisclaimer: true
      },

      // Audit Log (Blueprint Section 13.2 & 14)
      auditLog: [
        { id: 'AUD-1', actor: 'Karthik Raj (Admin)', action: 'Approved vendor tier upgrade → Platform Partner', entity: 'Chola Frames Studio', type: 'info', time: '2026-12-19 17:42' },
        { id: 'AUD-2', actor: 'Priya S. (Moderator)', action: 'Flagged unverified review containing external phone promo', entity: 'REV-304', type: 'warn', time: '2026-12-19 15:18' },
        { id: 'AUD-3', actor: 'Ops Desk (Urgent)', action: 'Confirmed urgent funeral vendor dispatch (9 min SLA)', entity: 'ENQ-5042', type: 'urgent', time: '2026-12-20 07:24' },
        { id: 'AUD-4', actor: 'Karthik Raj (Admin)', action: 'Suspended listing after unresolved no-response dispute', entity: 'Covai Sound & Stage Lights', type: 'danger', time: '2026-12-16 12:35' },
        { id: 'AUD-5', actor: 'Deepa V. (Support)', action: 'Logged customer data deletion request for compliance review', entity: 'CUS-2008', type: 'info', time: '2026-12-14 10:12' }
      ],

      // Monthly Time-Series Trend Data (for charts)
      trends: {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        enquiries: [42, 68, 95, 134, 178, 214],
        responded: [31, 53, 79, 115, 156, 191],
        quotations: [14, 29, 46, 71, 98, 124]
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (err) {
      console.warn('YAAVUMStore: Unable to read localStorage, using seed data.', err);
    }
    const seed = createSeedData();
    saveState(seed);
    return seed;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('YAAVUMStore: Unable to persist localStorage.', err);
    }
  }

  const YAAVUMStore = {
    TN_DISTRICTS,
    VERIFICATION_TIERS,
    CUSTOMER_SEGMENTS,
    PRICING_MODELS,

    getState() {
      return loadState();
    },

    update(mutator) {
      const state = loadState();
      mutator(state);
      saveState(state);
      return state;
    },

    logAudit(action, entity, type = 'info') {
      const session = global.YAAVUMAuth ? global.YAAVUMAuth.getSession() : null;
      const actor = session ? `${session.name} (${session.role})` : 'Administrator';
      const now = new Date();
      const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      this.update((state) => {
        state.auditLog.unshift({
          id: 'AUD-' + Date.now(),
          actor,
          action,
          entity,
          type,
          time: stamp
        });
        state.auditLog = state.auditLog.slice(0, 40);
      });
    },

    resetDemoData() {
      const fresh = createSeedData();
      saveState(fresh);
      return fresh;
    },

    getLiveCounts() {
      const state = loadState();
      return {
        pendingVendors: state.vendors.filter((v) => v.status === 'Pending Review').length,
        openEnquiries: state.enquiries.filter((e) => e.status === 'Awaiting Vendor' || e.status === 'Overdue SLA').length,
        urgentEnquiries: state.enquiries.filter((e) => e.urgent).length,
        flaggedReviews: state.reviews.filter((r) => r.status === 'Flagged' || r.status === 'Pending').length,
        openTickets: state.supportTickets.filter((t) => t.status !== 'Resolved').length
      };
    }
  };

  /* ------------------------------------------------------------------------
     Formatting & DOM Utilities
     ------------------------------------------------------------------------ */
  const YAAVUMUtils = {
    escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatINR(amount) {
      const num = Number(amount || 0);
      if (num <= 0) return 'Quotation-Only';
      return '₹' + num.toLocaleString('en-IN');
    },

    formatDate(dateStr) {
      if (!dateStr) return '—';
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    },

    initials(name) {
      return String(name || 'YV')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase();
    },

    getPageBase() {
      return window.location.pathname.toLowerCase().includes('/pages/') ? '' : 'pages/';
    },

    getRootBase() {
      return window.location.pathname.toLowerCase().includes('/pages/') ? '../' : '';
    },

    badgeClass(status) {
      const s = String(status || '').toLowerCase();
      if (s.includes('urgent')) return 'badge-urgent';
      if (['approved', 'active', 'confirmed', 'completed', 'platform partner', 'documents reviewed', 'responded', 'resolved'].some((k) => s.includes(k))) return 'badge-success';
      if (['pending', 'awaiting', 'in review', 'change requested', 'contact verified', 'quotation sent', 'open'].some((k) => s.includes(k))) return 'badge-warning';
      if (['suspended', 'rejected', 'flagged', 'overdue', 'disputed', 'hidden', 'deletion requested', 'cancelled'].some((k) => s.includes(k))) return 'badge-danger';
      return 'badge-neutral';
    },

    showToast(message, type = 'info') {
      let container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `<div class="toast__msg">${YAAVUMUtils.escapeHtml(message)}</div><button class="toast__close" aria-label="Dismiss">&times;</button>`;
      toast.querySelector('.toast__close').addEventListener('click', () => toast.remove());
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 180ms ease';
        setTimeout(() => toast.remove(), 200);
      }, 3600);
    },

    exportCSV(filename, headers, rows) {
      const csvLines = [
        headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(','),
        ...rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
      ];
      const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      YAAVUMUtils.showToast(`Exported ${filename}`, 'success');
    },

    /* ----------------------------------------------------------------------
       Zero-Dependency Pure SVG Chart Helpers
       ---------------------------------------------------------------------- */
    renderLineChart(container, labels, series) {
      if (!container) return;
      const w = 640, h = 240, padL = 38, padR = 16, padT = 18, padB = 30;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxVal = Math.max(10, ...series.flatMap((s) => s.data)) * 1.15;

      const xPos = (i) => padL + (labels.length === 1 ? plotW / 2 : (i / (labels.length - 1)) * plotW);
      const yPos = (v) => padT + plotH - (v / maxVal) * plotH;

      let grid = '';
      for (let step = 0; step <= 4; step++) {
        const val = Math.round((maxVal / 4) * step);
        const y = yPos(val);
        grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#E4ECEA" stroke-dasharray="3 3"/>`;
        grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#708886">${val}</text>`;
      }

      const xLabels = labels.map((lbl, i) =>
        `<text x="${xPos(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#4B6361">${YAAVUMUtils.escapeHtml(lbl)}</text>`
      ).join('');

      let paths = '';
      series.forEach((s, idx) => {
        const pts = s.data.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`);
        if (idx === 0) {
          const areaPts = `M ${xPos(0)},${padT + plotH} L ${pts.join(' L ')} L ${xPos(labels.length - 1)},${padT + plotH} Z`;
          paths += `<path d="${areaPts}" fill="${s.color}" fill-opacity="0.09"/>`;
        }
        paths += `<polyline fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(' ')}"/>`;
        s.data.forEach((v, i) => {
          paths += `<circle cx="${xPos(i).toFixed(1)}" cy="${yPos(v).toFixed(1)}" r="3.6" fill="#fff" stroke="${s.color}" stroke-width="2.2"><title>${s.name} (${labels[i]}): ${v}</title></circle>`;
        });
      });

      const legend = series.map((s) =>
        `<span class="chart-legend__item"><span class="chart-legend__swatch" style="background:${s.color}"></span>${YAAVUMUtils.escapeHtml(s.name)}</span>`
      ).join('');

      container.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Trend Chart">${grid}${xLabels}${paths}</svg><div class="chart-legend">${legend}</div>`;
    },

    renderBarChart(container, labels, series) {
      if (!container) return;
      const w = 560, h = 235, padL = 36, padR = 12, padT = 16, padB = 34;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxVal = Math.max(10, ...series.flatMap((s) => s.data)) * 1.15;

      let grid = '';
      for (let step = 0; step <= 4; step++) {
        const val = Math.round((maxVal / 4) * step);
        const y = padT + plotH - (val / maxVal) * plotH;
        grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#E4ECEA" stroke-dasharray="3 3"/>`;
        grid += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#708886">${val}</text>`;
      }

      const groupW = plotW / labels.length;
      const barW = Math.min(22, (groupW - 14) / series.length);
      let bars = '';
      labels.forEach((lbl, i) => {
        const groupStart = padL + i * groupW + (groupW - barW * series.length - (series.length - 1) * 4) / 2;
        series.forEach((s, si) => {
          const val = s.data[i] || 0;
          const bh = (val / maxVal) * plotH;
          const x = groupStart + si * (barW + 4);
          const y = padT + plotH - bh;
          bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${s.color}"><title>${lbl} — ${s.name}: ${val}</title></rect>`;
        });
        bars += `<text x="${(padL + i * groupW + groupW / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10.5" fill="#4B6361">${YAAVUMUtils.escapeHtml(lbl)}</text>`;
      });

      const legend = series.map((s) =>
        `<span class="chart-legend__item"><span class="chart-legend__swatch" style="background:${s.color}"></span>${YAAVUMUtils.escapeHtml(s.name)}</span>`
      ).join('');

      container.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar Chart">${grid}${bars}</svg><div class="chart-legend">${legend}</div>`;
    },

    renderDonutChart(container, items) {
      if (!container) return;
      const total = Math.max(1, items.reduce((sum, it) => sum + it.value, 0));
      const r = 64, cx = 86, cy = 86, strokeW = 22;
      const circumference = 2 * Math.PI * r;
      let offset = 0;

      const arcs = items.map((it) => {
        const frac = it.value / total;
        const dash = frac * circumference;
        const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${it.color}" stroke-width="${strokeW}" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"><title>${it.label}: ${it.value}</title></circle>`;
        offset += dash;
        return seg;
      }).join('');

      const legend = items.map((it) => {
        const pct = Math.round((it.value / total) * 100);
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:0.81rem;padding:4px 0;">
          <span style="display:flex;align-items:center;gap:8px;color:var(--yv-text-primary);"><span style="width:10px;height:10px;border-radius:3px;background:${it.color};display:inline-block;"></span>${YAAVUMUtils.escapeHtml(it.label)}</span>
          <strong style="font-variant-numeric:tabular-nums;">${it.value} <span style="font-weight:500;color:var(--yv-text-muted);">(${pct}%)</span></strong>
        </div>`;
      }).join('');

      container.innerHTML = `
        <div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap;justify-content:center;">
          <svg viewBox="0 0 172 172" width="172" height="172" role="img" aria-label="Distribution Chart">
            ${arcs}
            <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#102423">${total}</text>
            <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10.5" fill="#708886">Total</text>
          </svg>
          <div style="flex:1;min-width:165px;">${legend}</div>
        </div>
      `;
    }
  };

  global.YAAVUMStore = YAAVUMStore;
  global.YAAVUMUtils = YAAVUMUtils;
})(window);
