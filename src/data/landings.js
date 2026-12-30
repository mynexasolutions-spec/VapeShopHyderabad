// Keyword landing pages (each becomes /<slug>, is listed in the sitemap, footer and home page).
// They target the search phrases people actually type: "vape shop hyderabad", "online vape delivery hyderabad",
// "iqos terea hyderabad", "vape delivery secunderabad / gachibowli", "vape shop telangana".
//
// Keep the copy honest: the shop is in Hyderabad. Pages for other cities only say that we can confirm delivery on
// WhatsApp, they do not promise it. Edit the wording here if delivery to those cities changes.
//
// Fields:
//   category - product category shown on the page (null = a mix of everything)
//   panel    - paragraphs for the main text block (HTML-free; the page bolds nothing here)
//   related  - slugs of other landing pages to cross-link
//   maxPrice - only show products at or under this price (Rs.), cheapest first
//   priceTable - true shows a price range per category, computed from data/products.js

import { SITE } from './site';

export const landings = [
  {
    slug: 'vape-shop-hyderabad',
    metaTitle: 'Vape Shop Hyderabad | Best Vape Store Near Me in Hyderabad',
    description:
      'Vape shop in Hyderabad: original Elf Bar, AAOK, IGET & VOOPOO vapes with 30-40 min delivery. Vape store near me, 24/7 on WhatsApp, COD & UPI.',
    pill: 'Hyderabad, Telangana',
    h1: 'Vape Shop',
    h1Span: 'Hyderabad',
    lead: 'Vape Shop Hyderabad is a trusted vape store in Hyderabad for original disposable vapes, vape kits, pods and TEREA sticks. Order on WhatsApp, get express delivery, pay by cash on delivery or UPI.',
    category: null,
    productsHeading: 'Best Selling Vapes in Hyderabad',
    panelTitle: 'Best Vape Shop in Hyderabad – Disposable Vapes, Pods & Vape Kits',
    panel: [
      'If you search for a vape shop in Hyderabad or a vape store near me, you want three things: original products, a fair price and quick delivery. That is what we focus on. Our range covers Elf Bar disposables (TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro), AAOK devices up to 90,000 puffs, the IGET MOVE B50000, VOOPOO Drag and Argus kits, Uwell Caliburn pods, coils and TEREA sticks.',
      'Whether you live or work in West Hyderabad, Central Hyderabad or Secunderabad, we deliver directly to your doorstep across the twin cities. We deliver to HITEC City, Madhapur, Gachibowli, Kondapur, Jubilee Hills, Banjara Hills, Begumpet, Secunderabad, Kukatpally and every neighbourhood.',
      'There is no long checkout. Pick a product, tap "Buy on WhatsApp" and send your address. We confirm stock and the delivery time, and your order is packed discreetly. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Is there a vape shop near me in Hyderabad?',
        a: 'Yes. Vape Shop Hyderabad delivers vapes to every area of Hyderabad (Telangana). Message us on WhatsApp with your location and we will confirm the delivery time, usually 30-40 minutes in most areas.',
      },
      {
        q: 'Which is the best vape shop in Hyderabad?',
        a: 'Look for a shop that sells original products, shows clear prices and answers on WhatsApp. We stock only genuine Elf Bar, AAOK, IGET, VOOPOO and Uwell products, and most devices carry an original QR code you can verify.',
      },
      {
        q: 'Do you sell disposable vapes in Hyderabad?',
        a: 'Yes. We sell disposable vapes from 6,000 up to 90,000 puffs in fruity, ice and dessert flavours, along with vape kits, pods and coils.',
      },
      {
        q: 'Can I pay cash on delivery?',
        a: 'Yes. Cash on delivery and UPI are both available for orders in Hyderabad.',
      },
      {
        q: 'Where to buy vape in Hyderabad?',
        a: 'Order from Vape Shop Hyderabad. Pick a product on the website, tap "Buy on WhatsApp" and send your address. We deliver vapes, pods and vape kits across Hyderabad.',
      },
      {
        q: 'Is this a smoke shop in Hyderabad?',
        a: 'We are a vape shop. People often search for a smoke shop when they want vapes. We sell disposable vapes, vape kits, pods and TEREA sticks for IQOS ILUMA, and deliver across Hyderabad.',
      },
    ],
    keywords: [
      'vape shop hyderabad',
      'vape shop hyderabad near me',
      'vape in hyderabad',
      'best vape shop hyderabad',
      'disposable vape store hyderabad',
      'vape store near me',
      'vape hyderabad',
      'vapes hyderabad',
      'vape store hyderabad',
      'where to buy vape in hyderabad',
      'smoke shop hyderabad',
    ],
    whatsapp: 'Hi, I want to order a vape in Hyderabad.',
    related: ['online-vape-delivery-hyderabad', 'order-vape-whatsapp-hyderabad', 'disposable-vape-hyderabad', 'vape-price-hyderabad', 'cheap-vape-hyderabad', 'vape-shop-open-now-hyderabad', 'iqos-terea-hyderabad', 'vape-shop-telangana'],
  },
  {
    slug: 'online-vape-delivery-hyderabad',
    metaTitle: 'Online Vape Delivery Hyderabad | Vape Shop Hyderabad Online',
    description:
      'Online vape delivery in Hyderabad (Telangana) in 30-40 min. Order Elf Bar, AAOK, IGET & VOOPOO on WhatsApp. Original products, COD & UPI.',
    pill: 'Online delivery, Hyderabad (Telangana)',
    h1: 'Online Vape Delivery',
    h1Span: 'Hyderabad',
    lead: 'Order vapes online in Hyderabad without leaving home. Browse the range, message us on WhatsApp and get original disposable vapes, pods and vape kits delivered fast across Hyderabad.',
    category: null,
    productsHeading: 'Order Online in Hyderabad',
    panelTitle: 'Vape Shop Hyderabad Online – How Vape Delivery Works',
    panel: [
      'Our online vape shop in Hyderabad works in three steps. First, choose a product on the website. Second, tap "Buy on WhatsApp" and send your delivery address. Third, we confirm availability, price and delivery time and send your order, usually within 30-40 minutes in most parts of Hyderabad.',
      'Vape delivery in Hyderabad covers HITEC City, Madhapur, Gachibowli, Kondapur, Jubilee Hills, Banjara Hills, Panjagutta, Begumpet, Secunderabad, Kukatpally and Miyapur. If your area is not listed, send your location and we will check.',
      'Searching for the best vape shop in Hyderabad online? The shortlist is simple: original products only, prices shown upfront, discreet packing, cash on delivery or UPI, and real people answering on WhatsApp. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you offer online vape delivery in Hyderabad?',
        a: 'Yes. Place your order on WhatsApp and we deliver to your home, office or PG anywhere in Hyderabad (Telangana). Delivery time is usually 30-40 minutes in most areas.',
      },
      {
        q: 'How do I order a vape online in Hyderabad?',
        a: `Choose a product on the website, tap "Buy on WhatsApp" or message us directly, and share your address. We confirm stock, price and the delivery time before dispatch.`,
      },
      {
        q: 'Do you do vape home delivery in Hyderabad?',
        a: 'Yes. We deliver to your home, office or PG anywhere in Hyderabad (Telangana). Share your address on WhatsApp and we confirm the delivery time.',
      },
      {
        q: 'Is the packaging discreet?',
        a: 'Yes. Orders are packed plainly and delivered to the address you share. Please keep your phone reachable so our rider can find you.',
      },
      {
        q: 'What payment options are there?',
        a: 'Cash on delivery and UPI are available for online orders in Hyderabad.',
      },
    ],
    keywords: [
      'online vape delivery hyderabad',
      'vape delivery hyderabad',
      'vape shop hyderabad online',
      'best vape shop hyderabad online',
      'vape online delivery',
      'vape home delivery hyderabad',
      'vape shop near me home delivery',
      'online order vape shop near me',
      'buy vape in hyderabad',
      'vape online hyderabad',
      'vape quick delivery',
    ],
    whatsapp: 'Hi, I want to order a vape online for delivery in Hyderabad.',
    related: ['vape-shop-hyderabad', 'vape-shop-open-now-hyderabad', 'iqos-terea-hyderabad', 'vape-delivery-gachibowli'],
  },
  {
    slug: 'iqos-terea-hyderabad',
    metaTitle: 'IQOS TEREA Hyderabad | Buy TEREA Sticks for IQOS ILUMA',
    description:
      'Buy TEREA sticks for IQOS ILUMA in Hyderabad (Telangana). Order on WhatsApp for fast delivery. Check current variants and stock, COD & UPI.',
    pill: 'TEREA for IQOS ILUMA',
    h1: 'IQOS TEREA',
    h1Span: 'Hyderabad',
    lead: 'Looking for IQOS TEREA in Hyderabad? We stock TEREA heated tobacco sticks for IQOS ILUMA devices and deliver across Hyderabad. Message us for the variants available today.',
    category: 'TEREA',
    productsHeading: 'TEREA Sticks in Hyderabad',
    panelTitle: 'TEREA Sticks for IQOS ILUMA in Hyderabad',
    panel: [
      'TEREA are heated tobacco sticks made for IQOS ILUMA devices. They are heated, not burned. They come in four pack colours (green, blue, purple and red), and the variants in stock change from time to time, so please confirm on WhatsApp before you order.',
      'To buy IQOS TEREA in Hyderabad, send us a message with the pack colour you want and your address. We confirm availability and the delivery time and send your order with express delivery across Hyderabad, including HITEC City, Gachibowli, Jubilee Hills and Banjara Hills.',
      'TEREA sticks work only with IQOS ILUMA devices. For adult users (18+) only. Contains tobacco and nicotine.',
    ],
    faqs: [
      {
        q: 'Where can I buy IQOS TEREA in Hyderabad?',
        a: 'You can order TEREA sticks for IQOS ILUMA from Vape Shop Hyderabad on WhatsApp and get delivery across Hyderabad (Telangana).',
      },
      {
        q: 'Which IQOS devices work with TEREA sticks?',
        a: 'TEREA sticks are made for IQOS ILUMA devices. They are not compatible with older IQOS devices that use HEETS.',
      },
      {
        q: 'Which TEREA variants do you have?',
        a: 'TEREA comes in four pack colours: green, blue, purple and red. Stock changes, so message us on WhatsApp for what is available today.',
      },
    ],
    keywords: ['iqos terea hyderabad', 'terea sticks hyderabad', 'iqos iluma terea hyderabad', 'buy terea hyderabad'],
    whatsapp: 'Hi, I want to order TEREA sticks in Hyderabad.',
    related: ['vape-shop-hyderabad', 'online-vape-delivery-hyderabad', 'vape-shop-telangana'],
  },
  {
    slug: 'vape-delivery-secunderabad',
    metaTitle: 'Vape Delivery Secunderabad | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Secunderabad: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Secunderabad, Telangana',
    h1: 'Vape Delivery',
    h1Span: 'Secunderabad',
    lead: 'Need a vape delivered in Secunderabad? Order original disposable vapes, pods and vape kits from Vape Shop Hyderabad on WhatsApp. Send your location and we will confirm delivery to Secunderabad and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Secunderabad',
    panelTitle: 'Vape Delivery in Secunderabad – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Hyderabad is based in HITEC City, Hyderabad and delivers quickly across Secunderabad. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available.',
      'Searching for vape delivery in Secunderabad? Send your product and address on WhatsApp and we will tell you straight away whether we can deliver and how long it will take. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes to Secunderabad?',
        a: 'We take orders from Secunderabad on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'How long does vape delivery to Secunderabad take?',
        a: 'The time depends on your address and traffic. We give you an estimate on WhatsApp before dispatching your order.',
      },
      {
        q: 'What payment options are available?',
        a: 'Cash on delivery and UPI are available. We confirm the payment method when we confirm your order.',
      },
    ],
    keywords: ['vape delivery secunderabad', 'vape shop secunderabad', 'vape store secunderabad', 'buy vape online secunderabad'],
    whatsapp: 'Hi, I want to order a vape in Secunderabad. Can you deliver to my location?',
    related: ['vape-delivery-gachibowli', 'vape-shop-telangana', 'online-vape-delivery-hyderabad'],
  },
  {
    slug: 'vape-delivery-gachibowli',
    metaTitle: 'Vape Delivery Gachibowli | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Gachibowli: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Gachibowli, Hyderabad',
    h1: 'Vape Delivery',
    h1Span: 'Gachibowli',
    lead: 'Want a vape delivered in Gachibowli? Order original disposable vapes, pods and vape kits from Vape Shop Hyderabad on WhatsApp. Send your location and we will confirm delivery to Gachibowli and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Gachibowli',
    panelTitle: 'Vape Delivery in Gachibowli – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Hyderabad is based in Madhapur and delivers quickly across Gachibowli and Financial District. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available.',
      'Searching for vape delivery in Gachibowli? Send your product and address on WhatsApp and we will tell you straight away whether we can deliver and how long it will take. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes to Gachibowli?',
        a: 'We take orders from Gachibowli on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'How long does vape delivery to Gachibowli take?',
        a: 'The time depends on your address and traffic. We give you an estimate on WhatsApp before dispatching your order.',
      },
      {
        q: 'Are the vapes original?',
        a: 'Yes. We only sell 100% authentic products from Elf Bar, AAOK, IGET, VOOPOO and Uwell. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['vape delivery gachibowli', 'vape shop gachibowli', 'vape store gachibowli', 'buy vape online gachibowli'],
    whatsapp: 'Hi, I want to order a vape in Gachibowli. Can you deliver to my location?',
    related: ['vape-delivery-secunderabad', 'vape-shop-telangana', 'online-vape-delivery-hyderabad'],
  },
  {
    slug: 'vape-shop-telangana',
    metaTitle: 'Vape Shop Telangana | Online Vape Delivery from Hyderabad',
    description:
      'Vape shop for Telangana from Hyderabad: original Elf Bar, AAOK, IGET & VOOPOO. Fast delivery in Hyderabad, WhatsApp orders from Telangana. COD & UPI.',
    pill: 'Telangana',
    h1: 'Vape Shop',
    h1Span: 'Telangana',
    lead: 'Vape Shop Hyderabad serves Telangana from Hyderabad. We deliver fast across Hyderabad, and you can message us on WhatsApp from Secunderabad, Warangal, Karimnagar and Nizamabad to check delivery to your area.',
    category: null,
    productsHeading: 'Popular Vapes in Telangana',
    panelTitle: 'Online Vape Shop for Telangana',
    panel: [
      'If you are looking for a vape shop in Telangana, we are based in Hyderabad and deliver quickly across the whole city, usually in 30-40 minutes. For other parts of Telangana, such as Secunderabad, Warangal, Karimnagar and Nizamabad, send us your location on WhatsApp and we will confirm if we can deliver and how long it will take.',
      'Our range covers Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO Drag and Argus kits, Uwell pods and coils, and TEREA sticks for IQOS ILUMA. Everything is original, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you have a vape shop in Telangana?',
        a: 'Our shop is in HITEC City, Hyderabad (Telangana). We deliver across Hyderabad & Secunderabad and take WhatsApp orders from nearby Telangana cities, confirming delivery for your address.',
      },
      {
        q: 'Can I order from Warangal, Karimnagar or Nizamabad?',
        a: 'Message us your location on WhatsApp. We confirm whether we can deliver to your address and the time it will take before you pay.',
      },
      {
        q: 'Where in Hyderabad do you deliver fastest?',
        a: 'Most areas of Hyderabad get delivery in 30-40 minutes, including HITEC City, Madhapur, Gachibowli, Jubilee Hills, Banjara Hills and Secunderabad.',
      },
    ],
    keywords: ['vape shop telangana', 'vape delivery telangana', 'online vape shop telangana', 'vape store telangana'],
    whatsapp: 'Hi, I want to order a vape in Telangana. Can you deliver to my location?',
    related: ['vape-shop-hyderabad', 'vape-delivery-warangal', 'vape-delivery-gachibowli', 'vape-delivery-secunderabad'],
  },

  {
    slug: 'elf-bar-hyderabad',
    metaTitle: 'Elf Bar Hyderabad | Buy Original Elf Bar Vapes Online',
    description:
      'Buy original Elf Bar vapes in Hyderabad: TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro. Prices shown, fast delivery, COD & UPI.',
    pill: 'Elf Bar in Hyderabad',
    h1: 'Elf Bar',
    h1Span: 'Hyderabad',
    lead: 'Order original Elf Bar disposable vapes in Hyderabad. Pick from TE6000, EP8000, FS18000, Raya D3 Pro and Ice King Pro in fruity, ice and dessert flavours, delivered fast across Hyderabad.',
    category: 'ELF BAR VAPE',
    productsHeading: 'Elf Bar Vapes in Hyderabad',
    panelTitle: 'Elf Bar Vape Price & Flavours in Hyderabad',
    panel: [
      'Elf Bar is one of the most popular disposable vape brands, and we stock a wide range in Hyderabad: TE6000, EP8000, FS18000, Raya D1, Raya D3 Pro and Ice King Pro, with puff counts from 6,000 up to 40,000. Flavours include Strawberry Grape, Peach Berry, Watermelon Ice, Double Mango, Kiwi Passion Fruit Guava, Durian King and Vanilla Custard.',
      'Elf Bar prices in Hyderabad are listed on every product card. Ask on WhatsApp for what is in stock today, and we deliver to HITEC City, Gachibowli, Jubilee Hills, Banjara Hills and across Hyderabad. Cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy an Elf Bar in Hyderabad?',
        a: 'You can order original Elf Bar vapes from Vape Shop Hyderabad on WhatsApp and get delivery across Hyderabad (Telangana).',
      },
      {
        q: 'What is the Elf Bar price in Hyderabad?',
        a: 'Prices depend on the model and puff count and are shown on each product card. Message us on WhatsApp to confirm the current price and stock.',
      },
      {
        q: 'Is the Elf Bar you sell original?',
        a: 'Yes. We only sell 100% authentic products. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['elf bar hyderabad', 'elf bar price hyderabad', 'buy elf bar hyderabad', 'elf bar vape hyderabad', 'elf bar ep8000', 'elf bar double mango', 'double mango vape', 'vanilla vape', 'peach berry vape', 'raya d3 flavours'],
    whatsapp: 'Hi, I want to order an Elf Bar in Hyderabad.',
    related: ['disposable-vape-hyderabad', 'vape-price-hyderabad', 'aaok-vape-hyderabad'],
  },
  {
    slug: 'aaok-vape-hyderabad',
    metaTitle: 'AAOK Vape Hyderabad | AAOK 90000, 80000 & 60000 Puffs',
    description:
      'Buy original AAOK vapes in Hyderabad (Telangana): AAOK 15000, 60000, ABAC 80000 and 90000 puffs. Prices shown, fast delivery, COD & UPI. Order on WhatsApp.',
    pill: 'AAOK in Hyderabad',
    h1: 'AAOK Vape',
    h1Span: 'Hyderabad',
    lead: 'Looking for an AAOK vape in Hyderabad? We deliver original AAOK disposables from 15,000 up to 90,000 puffs across Hyderabad. Order on WhatsApp.',
    category: 'AAOK VAPE',
    productsHeading: 'AAOK Vapes in Hyderabad',
    panelTitle: 'AAOK Vape in Hyderabad – Ultra High Puff Disposables',
    panel: [
      'AAOK disposables are known for very high puff counts. We offer AAOK 15000, AAOK 60000, AAOK ABAC 80000 and AAOK 90000 in flavours like Cool Mint, Blue Razz Ice, Blueberry Ice, Watermelon Bubble Gum and Cheese Cake. Assorted flavour options are available on some models.',
      'Order on WhatsApp with your address in Hyderabad. We confirm price, flavour availability and delivery time, and deliver across Hyderabad. Cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you sell AAOK vapes in Hyderabad?',
        a: 'Yes. We sell original AAOK 15000, 60000, ABAC 80000 and 90000 disposable vapes with delivery across Hyderabad (Telangana).',
      },
      {
        q: 'Which AAOK has the most puffs?',
        a: 'The AAOK 90000 is the highest puff model we list. The ABAC 80000 and AAOK 60000 are the next options.',
      },
    ],
    keywords: ['aaok vape hyderabad', 'aaok 90000 hyderabad', 'aaok 80000 hyderabad', 'aaok vape hyderabad', 'aaok 90000 puffs', 'aaok 60000 puffs', 'aaok 90k', 'vape 90000 puffs'],
    whatsapp: 'Hi, I want to order an AAOK vape in Hyderabad.',
    related: ['elf-bar-hyderabad', 'iget-vape-hyderabad', 'disposable-vape-hyderabad'],
  },
  {
    slug: 'iget-vape-hyderabad',
    metaTitle: 'IGET Vape Hyderabad | IGET MOVE B50000 Delivery',
    description:
      'Buy the original IGET MOVE B50000 vape in Hyderabad (Telangana): dual flavour, 50,000 puffs. Price shown, fast delivery, COD & UPI. Order on WhatsApp.',
    pill: 'IGET in Hyderabad',
    h1: 'IGET Vape',
    h1Span: 'Hyderabad',
    lead: 'Order the original IGET MOVE B50000 dual-flavour vape in Hyderabad. We deliver across Hyderabad, with cash on delivery and UPI available.',
    category: 'IGET VAPE',
    productsHeading: 'IGET Vape in Hyderabad',
    panelTitle: 'IGET Vape in Hyderabad – IGET MOVE B50000',
    panel: [
      'The IGET MOVE B50000 is a dual-flavour disposable vape with up to 50,000 puffs. We stock it in Grape Ice and Blackcurrant and deliver across Hyderabad.',
      'Order on WhatsApp with your address, and we confirm stock, price and delivery time before dispatch. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy an IGET vape in Hyderabad?',
        a: 'Order the IGET MOVE B50000 from Vape Shop Hyderabad on WhatsApp and get delivery across Hyderabad (Telangana).',
      },
      {
        q: 'How many puffs does the IGET MOVE B50000 have?',
        a: 'It is rated for up to 50,000 puffs and has two flavours in one device.',
      },
    ],
    keywords: ['iget vape hyderabad', 'iget move b50000 hyderabad', 'iget vape price hyderabad', 'iget vape hyderabad'],
    whatsapp: 'Hi, I want to order an IGET vape in Hyderabad.',
    related: ['elf-bar-hyderabad', 'aaok-vape-hyderabad', 'disposable-vape-hyderabad'],
  },
  {
    slug: 'vape-kit-hyderabad',
    metaTitle: 'Vape Kit Hyderabad | VOOPOO Drag & Argus Pod Kits',
    description:
      'Buy vape kits and pod kits in Hyderabad: VOOPOO Drag, Argus, Uwell Caliburn, coils and pods. Original, fast delivery, COD & UPI.',
    pill: 'Vape kits & pods',
    h1: 'Vape Kit',
    h1Span: 'Hyderabad',
    lead: 'Shop refillable vape kits, pod systems, coils and pods in Hyderabad. VOOPOO Drag and Argus, Uwell Caliburn and more, delivered across Hyderabad.',
    category: 'VAPE KITS',
    productsHeading: 'Vape Kits, Pods & Coils in Hyderabad',
    panelTitle: 'Pod Vape & Vape Kits in Hyderabad',
    panel: [
      'If you prefer a refillable device to a disposable, we stock vape kits and pods in Hyderabad: VOOPOO Drag 5, Drag 6 and Drag Sub-Ohm kits, VOOPOO Argus A and Argus G3 pod kits, Uwell Caliburn pods, plus replacement coils and empty cartridges.',
      'Message us on WhatsApp if you need help choosing between a pod kit and a sub-ohm kit. We confirm stock and delivery to your address in Hyderabad. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy a vape kit in Hyderabad?',
        a: 'Order VOOPOO and Uwell vape kits, pods and coils from Vape Shop Hyderabad on WhatsApp and get delivery across Hyderabad.',
      },
      {
        q: 'Do you sell replacement coils and pods?',
        a: 'Yes. We stock VOOPOO PnP coils, Argus pods and Uwell Caliburn pods. Message us to check the current stock.',
      },
    ],
    keywords: ['vape kit hyderabad', 'vape kits', 'pod vape hyderabad', 'voopoo hyderabad', 'voopoo drag hyderabad', 'uwell caliburn hyderabad', 'argus g3', 'voopoo argus g3', 'argus a pod kit', 'empty pod'],
    whatsapp: 'Hi, I want to order a vape kit in Hyderabad.',
    related: ['disposable-vape-hyderabad', 'vape-price-hyderabad', 'vape-shop-hyderabad'],
  },
  {
    slug: 'disposable-vape-hyderabad',
    metaTitle: 'Disposable Vape Hyderabad | 6000 to 90000 Puffs Delivery',
    description:
      'Buy disposable vapes in Hyderabad: Elf Bar, AAOK and IGET from 6,000 to 90,000 puffs. Fruity, ice & dessert flavours. Original, COD & UPI.',
    pill: 'Disposable vapes',
    h1: 'Disposable Vape',
    h1Span: 'Hyderabad',
    lead: 'Shop original disposable vapes in Hyderabad from 6,000 up to 90,000 puffs. Elf Bar, AAOK and IGET in fruity, ice and dessert flavours, delivered across Hyderabad.',
    category: null,
    productsHeading: 'Disposable Vapes in Hyderabad',
    panelTitle: 'Disposable Vapes in Hyderabad – Brands, Puffs & Flavours',
    panel: [
      'Disposable vapes need no refilling or charging setup. You just use them and replace them. In Hyderabad we offer Elf Bar (6,000 to 40,000 puffs), AAOK (15,000 to 90,000 puffs) and the IGET MOVE B50000, in fruity, ice and dessert flavours.',
      'See our full range on the shop page, or browse the flavour guide to pick one. Order on WhatsApp with your address and we confirm price, stock and delivery time. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy a disposable vape in Hyderabad?',
        a: 'Order original disposable vapes from Vape Shop Hyderabad on WhatsApp and get delivery across Hyderabad (Telangana).',
      },
      {
        q: 'Which disposable vape has the most puffs?',
        a: 'AAOK 90000 is the highest puff device we list, followed by AAOK ABAC 80000 and the IGET MOVE B50000.',
      },
    ],
    keywords: ['disposable vape hyderabad', 'disposable vapes hyderabad', 'buy disposable vape hyderabad', 'vape flavours hyderabad'],
    whatsapp: 'Hi, I want to order a disposable vape in Hyderabad.',
    related: ['elf-bar-hyderabad', 'aaok-vape-hyderabad', 'vape-price-hyderabad'],
  },
  {
    slug: 'vape-price-hyderabad',
    metaTitle: 'Vape Price in Hyderabad | Elf Bar, AAOK, IGET Price List',
    description:
      'Vape price list for Hyderabad: Elf Bar, AAOK, IGET, VOOPOO kits and TEREA with the current price range for each. Fast delivery, COD & UPI.',
    pill: 'Price list',
    h1: 'Vape Price in',
    h1Span: 'Hyderabad',
    lead: 'See what vapes cost in Hyderabad. The price range for each brand below is calculated from our live product list. Open a product for the exact price.',
    category: null,
    priceTable: true,
    productsHeading: 'Vapes with Prices',
    panelTitle: 'Vape Price List in Hyderabad',
    panel: [
      'Vape prices in Hyderabad depend on the brand, the puff count and the flavour. The table above shows the lowest and highest price for each brand we sell, and every product card below shows its exact price.',
      'Prices can change, so confirm the price and stock on WhatsApp when you order. We deliver across Hyderabad (Telangana), and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'What is the price of a vape in Hyderabad?',
        a: 'It depends on the brand and model. See the price range for each brand on this page, and the exact price on each product card.',
      },
      {
        q: 'Do prices include delivery?',
        a: 'Message us your address on WhatsApp and we confirm the final amount, including any delivery charge, before you order.',
      },
    ],
    keywords: ['vape price hyderabad', 'vape price in hyderabad', 'elf bar price hyderabad', 'elf bar ep8000 price', 'iget vape price', 'argus g3 price', 'vape price list hyderabad', 'disposable vape price hyderabad'],
    whatsapp: 'Hi, can you share the vape price list for Hyderabad?',
    related: ['cheap-vape-hyderabad', 'disposable-vape-hyderabad', 'elf-bar-hyderabad', 'vape-shop-hyderabad'],
  },
  {
    slug: 'vape-shop-open-now-hyderabad',
    metaTitle: 'Vape Shop Open Now Hyderabad | 24/7 Vape Delivery',
    description:
      'Vape shop open now in Hyderabad (Telangana): order 24/7 on WhatsApp for late-night vape delivery. Original Elf Bar, AAOK, IGET & VOOPOO, COD & UPI.',
    pill: 'Open 24/7 on WhatsApp',
    h1: 'Vape Shop Open Now',
    h1Span: 'Hyderabad',
    lead: 'Need a vape right now in Hyderabad? Message us on WhatsApp at any hour. We take orders 24/7, and delivery timing at night depends on the area.',
    category: null,
    productsHeading: 'Order Now in Hyderabad',
    panelTitle: 'Late Night Vape Delivery in Hyderabad',
    panel: [
      'Our WhatsApp line is open 24/7. If you search for a vape shop open now in Hyderabad, send us a message with the product and your address, and we confirm stock and the delivery time.',
      'At night, delivery time can vary by area, so we confirm it before dispatch. We deliver across Hyderabad, including HITEC City, Gachibowli, Jubilee Hills and Banjara Hills. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Is there a vape shop open now in Hyderabad?',
        a: 'Yes. Our WhatsApp line is open 24/7. Send us your order and address, and we confirm stock and delivery time.',
      },
      {
        q: 'Do you deliver vapes at night in Hyderabad?',
        a: 'We take orders at any hour. Night delivery depends on the area, so we confirm the time on WhatsApp before dispatching your order.',
      },
    ],
    keywords: ['vape shop open now hyderabad', '24 hour vape shop hyderabad', 'late night vape delivery hyderabad', 'vape shop near me open now', 'vape store near me now', 'vape near me open now'],
    whatsapp: 'Hi, I want to order a vape in Hyderabad right now.',
    related: ['vape-shop-hyderabad', 'online-vape-delivery-hyderabad', 'disposable-vape-hyderabad'],
  },
  {
    slug: 'vape-delivery-warangal',
    metaTitle: 'Vape Delivery Warangal | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Warangal: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Warangal',
    h1: 'Vape Delivery',
    h1Span: 'Warangal',
    lead: 'Want a vape delivered in Warangal? Order original disposable vapes, pods and vape kits from Vape Shop Hyderabad on WhatsApp. Send your location and we will confirm delivery to your part of Warangal and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Warangal',
    panelTitle: 'Vape Delivery in Warangal – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Hyderabad is based in Hyderabad and also takes orders for Warangal. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes in Warangal?',
        a: 'We take orders from Warangal on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'Which parts of Warangal can you reach fastest?',
        a: 'Main city areas along NH-163 are confirmed individually before dispatch. We confirm the time for your address on WhatsApp.',
      },
    ],
    keywords: ['vape delivery warangal', 'vape shop warangal', 'online vape delivery warangal', 'buy vape online warangal'],
    whatsapp: 'Hi, I want to order a vape in Warangal. Can you deliver to my location?',
    related: ['vape-shop-telangana', 'vape-delivery-gachibowli', 'vape-delivery-secunderabad'],
  },

  {
    slug: 'order-vape-whatsapp-hyderabad',
    metaTitle: 'Order Vape on WhatsApp Hyderabad | Vape Order in 30-40 Min',
    description:
      'Order vape on WhatsApp in Hyderabad (Telangana): pick a product, send your address, get fast delivery. Original Elf Bar, AAOK, IGET, COD & UPI.',
    pill: 'WhatsApp ordering',
    h1: 'Order Vape on WhatsApp',
    h1Span: 'Hyderabad',
    lead: 'No app, no sign-up. To order a vape in Hyderabad, pick a product, tap "Buy on WhatsApp" and send your address. We confirm and deliver across Hyderabad.',
    category: null,
    productsHeading: 'Pick a Product and Order on WhatsApp',
    panelTitle: 'How to Order a Vape on WhatsApp in Hyderabad',
    panel: [
      'Ordering a vape on WhatsApp takes a minute. Open a product, tap "Buy on WhatsApp" and a ready message with the product name and price opens in WhatsApp. Add your address and send it. We reply to confirm stock, the final amount and the delivery time.',
      'The same works for a vape order from anywhere in Hyderabad (Telangana): HITEC City, Gachibowli, Jubilee Hills, Banjara Hills, Madhapur, Secunderabad and every area. Pay by cash on delivery or UPI. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'How do I order a vape on WhatsApp?',
        a: 'Choose a product on the website and tap "Buy on WhatsApp". Send the pre-filled message with your delivery address, and we confirm stock, price and delivery time.',
      },
      {
        q: 'What is the WhatsApp number for vape orders in Hyderabad?',
        a: `Our WhatsApp number is ${SITE.phoneDisplay}. We take orders 24/7.`,
      },
      {
        q: 'Do I need to pay in advance?',
        a: 'Cash on delivery and UPI are available. We confirm the payment method when we confirm your order.',
      },
    ],
    keywords: ['whatsapp vape', 'vape whatsapp', 'vape order', 'order vape online hyderabad', 'vape order online'],
    whatsapp: 'Hi, I want to order a vape in Hyderabad.',
    related: ['online-vape-delivery-hyderabad', 'vape-shop-hyderabad', 'vape-price-hyderabad'],
  },
  {
    slug: 'cheap-vape-hyderabad',
    metaTitle: 'Cheap Vape Hyderabad | Vapes Under Rs. 2,000 with Delivery',
    description:
      'Budget vapes in Hyderabad (Telangana): every vape under Rs. 2,000, cheapest first. Original Elf Bar and AAOK, fast delivery, COD & UPI.',
    pill: 'Budget vapes',
    h1: 'Cheap Vape',
    h1Span: 'Hyderabad',
    lead: 'Looking for a cheap vape in Hyderabad? These are all our original vapes under Rs. 2,000, listed cheapest first. Order on WhatsApp for delivery across Hyderabad.',
    category: null,
    maxPrice: 2000,
    productsHeading: 'Vapes Under Rs. 2,000',
    panelTitle: 'Budget Vapes in Hyderabad – Best Value Under Rs. 2,000',
    panel: [
      'A lower price should not mean a copy. Every vape on this page is original, with the cheapest options first. Elf Bar TE6000 and EP8000 are among our lowest-priced disposables, and AAOK 15000 is an option if you want a different brand.',
      'Prices on this page come from our live product list, so they stay up to date. Confirm the final amount on WhatsApp when you order. We deliver across Hyderabad (Telangana), and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'What is the cheapest vape in Hyderabad?',
        a: 'The cheapest vapes we sell are listed first on this page. Prices come from our live product list.',
      },
      {
        q: 'Are cheap vapes original?',
        a: 'Yes. We only sell 100% authentic products. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['cheap vape hyderabad', 'vape under 2000', 'vape under 1800', 'budget vape hyderabad', 'cheap vapes near me'],
    whatsapp: 'Hi, I want a budget vape in Hyderabad.',
    related: ['vape-price-hyderabad', 'elf-bar-hyderabad', 'disposable-vape-hyderabad'],
  },
];

export const getLanding = (slug) => landings.find((l) => l.slug === slug);
