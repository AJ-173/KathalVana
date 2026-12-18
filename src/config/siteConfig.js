// All editable content lives here.

export const PACK_GRAMS = { '250 g': 250, '500 g': 500, '1 kg': 1000, '2 kg': 2000 };
export const calculatePrice = (pricePerKg, size) => Math.round((pricePerKg * (PACK_GRAMS[size] || 0)) / 1000);
export const formatPrice = (n) => `₹${n}`;

const NOTE =
  'These are plain-language drafts to help set fair expectations. They are not legal advice — please have them reviewed and adapted before treating them as final.';
const MAIL = 'ayushjaiswal173173@gmail.com';

export const siteConfig = {
  brand: {
    name: 'KathalVana',
    tagline: 'Fresh Kathal, Carefully Prepared for Your Home.',
    email: MAIL,
    market: 'Pune, Maharashtra',
    year: 2026,
  },

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'Our Products', href: '#products' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    badge: 'Freshly Cut to Order',
    headline: 'Fresh Kathal. Cut Just for You.',
    subtext: 'From whole fruit to your kitchen, we carefully cut, clean and pack fresh jackfruit after you order.',
    primaryCta: 'Order Fresh Kathal',
    secondaryCta: 'Explore Our Products',
    image: '/images/hero.jpg',
    imageAlt: 'A whole jackfruit with freshly cut raw pieces and golden ripe bulbs on banana leaves',
  },

  // Pack sizes offered in the order form (both products)
  orderPackSizes: ['250 g', '500 g', '1 kg', '2 kg'],

  products: {
    heading: 'Freshness in Every Pack',
    subtitle: 'Choose your favourite Kathal, freshly prepared for your kitchen.',
    items: [
      {
        id: 'raw-kathal',
        name: 'Fresh Raw Kathal',
        description: 'Freshly peeled, cleaned and cut jackfruit, ready for your favourite traditional recipes.',
        image: '/images/raw-kathal.jpg',
        imageAlt: 'Freshly peeled and cut raw jackfruit pieces in a steel bowl',
        packSizes: ['500 g', '1 kg'],
        pricePerKg: 160,
        cta: 'Order Raw Kathal',
      },
      {
        id: 'ripe-kathal',
        name: 'Fresh Ripe Kathal',
        description: 'Sweet, golden jackfruit bulbs, carefully cleaned and packed, ready to enjoy.',
        image: '/images/ripe-kathal.jpg',
        imageAlt: 'Golden ripe jackfruit bulbs in a white bowl',
        packSizes: ['250 g', '500 g'],
        pricePerKg: 200,
        cta: 'Order Ripe Kathal',
      },
    ],
  },

  howItWorks: {
    heading: 'Fresh Kathal in 4 Simple Steps',
    steps: [
      { icon: 'ShoppingBasket', title: 'Choose Your Favourite Kathal', text: 'Select fresh raw or ripe jackfruit.' },
      { icon: 'ClipboardList', title: 'Place Your Order Request', text: 'Fill out our simple online order form.' },
      { icon: 'Scissors', title: 'Freshly Prepared', text: 'We carefully cut, clean and pack your jackfruit.' },
      { icon: 'Truck', title: 'Delivered to Your Doorstep', text: 'Receive your fresh Kathal at home.' },
    ],
  },

  why: {
    heading: 'Why Choose KathalVana?',
    items: [
      { icon: 'Sparkles', title: 'Freshly Prepared After Ordering', text: 'We prepare your jackfruit after receiving your order request.' },
      { icon: 'PackageCheck', title: 'Carefully Cleaned & Packed', text: 'Thoughtful preparation for your convenience.' },
      { icon: 'MapPin', title: 'Convenient Doorstep Delivery', text: 'Enjoy fresh Kathal delivered to your home.' },
      { icon: 'Soup', title: 'Traditional Indian Taste', text: 'A familiar favourite for Indian households.' },
    ],
  },

  about: {
    headline: 'Bringing Fresh Kathal Closer to Every Home.',
    text: 'At KathalVana, we believe enjoying jackfruit should be simple and convenient. We bring you fresh raw and ripe jackfruit, carefully prepared and packed so you can enjoy its traditional taste without the hassle of cutting and cleaning.',
    cta: 'Explore Our Products',
    image: '/images/story.jpg',
    imageAlt: 'A whole jackfruit with freshly cut pieces on a wooden board in a sunlit kitchen',
  },

  orderCta: {
    headline: 'Craving Fresh Kathal?',
    text: 'Place your order request directly through our website. Tell us what you need, and we’ll get back to you with availability, today’s prices and delivery details.',
    cta: 'Place Your Order',
  },

  orderModal: {
    heading: 'Order Fresh Kathal',
    subtext: 'Tell us what you need. Fill in your details, and our team will contact you to confirm availability, today’s price and delivery information.',
    successTitle: 'Thank You! Your Order Request Has Been Submitted.',
    successText: 'Our team will contact you shortly to confirm availability, the final price and delivery details.',
    errorText: 'We couldn’t submit your request right now. Please try again.',
  },

  footer: {
    instagramLabel: 'Instagram (coming soon)',
    instagramHref: '#',
  },

  policies: {
    'Privacy Policy': {
      intro: 'KathalVana respects your privacy. This plain-language draft explains what we collect through this website and how it is used.',
      sections: [
        { heading: 'Information We Collect', body: 'When you place an order request, we collect the details you share with us: your full name, contact number, delivery address and any notes you add to the form.' },
        { heading: 'How We Use Your Information', body: 'We use these details only to contact you about your order request, confirm availability and delivery, and arrange payment on confirmation.' },
        { heading: 'How Your Request Reaches Us', body: 'Your order request is stored in a private Google Sheet so our team can review and manage orders. We use your details only to handle your order and coordinate delivery.' },
        { heading: 'What We Do Not Do', list: ['We do not sell or rent your information to anyone.', 'We do not add you to marketing lists without your consent.', 'We do not collect payment details — no payments are taken on this website.'] },
        { heading: 'Data Retention', body: 'We keep order request details in our order-management sheet only as long as needed to handle your order and any follow-up, after which they are deleted.' },
        { heading: 'Questions', body: `Write to us at ${MAIL} to ask about, correct or delete your details.` },
      ],
      note: NOTE,
    },
    'Terms and Conditions': {
      intro: 'These draft terms set fair expectations for using the KathalVana website and placing order requests.',
      sections: [
        { heading: 'Order Requests Are Not Confirmed Orders', body: 'Submitting a request through this website is an enquiry. Your order is confirmed only after our team contacts you and confirms availability and delivery details with you.' },
        { heading: 'Pricing', body: 'Prices are shown per kilogram on this website, and the total for your chosen pack size is calculated automatically. The final amount is confirmed when we contact you, along with any delivery charges.' },
        { heading: 'Accuracy of Details', body: 'Please provide an accurate name, contact number and delivery address so we can reach you and deliver successfully.' },
        { heading: 'Availability', body: 'Availability depends on seasonal supply and daily stock. Where something is unavailable, we may suggest an alternative or a different pack size.' },
        { heading: 'Responsible Use', body: 'This website is intended for genuine order requests for delivery within Pune, Maharashtra.' },
        { heading: 'Changes', body: 'We may update these terms and prices from time to time. The latest version will always be available on this page.' },
      ],
      note: NOTE,
    },
    'Delivery and Refund Policy': {
      intro: 'A simple draft covering how delivery works and what happens if something goes wrong.',
      sections: [
        { heading: 'Delivery Area', body: 'We currently deliver within Pune, Maharashtra.' },
        { heading: 'Delivery Details', body: 'Delivery timing and any delivery charges are shared with you when we confirm your order. Nothing is charged through this website.' },
        { heading: 'A Fresh, Perishable Product', body: 'Jackfruit is fresh and perishable. We prepare your pack close to your delivery time so it reaches you in good condition, and we encourage prompt refrigeration.' },
        { heading: 'On Receiving Your Order', body: `Please check your pack at delivery. If anything looks wrong, contact us the same day at ${MAIL} with your order details.` },
        { heading: 'Refunds and Replacements', body: 'For genuine quality concerns, we offer a replacement or a refund, decided case by case after we discuss the issue with you.' },
        { heading: 'Contact', body: `Reach us any time at ${MAIL}.` },
      ],
      note: NOTE,
    },
  },
};
