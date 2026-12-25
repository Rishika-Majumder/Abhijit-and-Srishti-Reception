export const weddingData = {
  monogram: { first: 'A', second: 'S' },
  shortDate: '22 – 24 . 01 . 2027',
  weddingDateDisplay: '24th January 2027, Sunday',
  weddingDateISO: '2027-01-24T09:00:00+05:30',
  locationSummary: 'Zirakpur, Punjab',
  invocations: [
    '|| ॐ श्री गणेशाय नमः ||',
    '|| श्री माँ बालात्रिपुरसुन्दर्यै नमः ||',
    '|| श्री मातृ पितृ गुरु चरणकमलेभ्यो नमः ||',
  ],
  blessingsLead: 'With the blessings of',
  blessingsDeity: 'Maa Bala Tripurasundari & our Ancestors,',
  elders: [
    {
      name: 'Smt. Sarojini Devi',
      relation: 'W/o Late Acharya Anasuya Prasad Bhatt',
    },
    {
      name: 'Smt. Narmada Devi',
      relation: 'W/o Late Pt. Girish Bhatt Jyotirvid',
    },
  ],
  inviteLine:
    'cordially invite you to join us in celebrating the wedding ceremony of their beloved grandson',
  groom: {
    firstName: 'Abhijit',
    roleBadge: 'THE GROOM',
    portraitAlt: 'Illustration of Abhijit standing in a sunlit garden',
    parentLineShort: '(S/o Mrs. Munni & Mr. Subhash C. Bhatt)',
    address: '#201, Green Valley Apartments, Dhakoli, Zirakpur, Punjab',
    description:
      'With warmth in his smile, love in his heart, and dreams of a beautiful tomorrow, he is ready to begin the most special chapter of his life. Surrounded by the joy and blessings of his loved ones, he looks forward to a lifetime of companionship, countless adventures, and a love that grows stronger with every passing day.',
  },
  bride: {
    firstName: 'Srishti',
    roleBadge: 'THE BRIDE',
    portraitAlt: 'Illustration of Srishti in a teal dress in a sunlit garden',
    parentLineShort: '(D/o Mrs. Parveen & Mr. Surinder Kumar Setia)',
    address: 'Malout, Punjab',
    description:
      'With grace in her steps, kindness in her heart, and a smile that brightens every room, she is ready to embark on a beautiful new journey. Carrying the love and blessings of her family, she steps into a lifetime of togetherness, shared dreams, endless laughter, and unforgettable memories.',
  },
  googleCalendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Abhijit+%26+Srishti+Wedding&dates=20270124T123000Z/20270124T173000Z&details=Wedding+celebrations+of+Abhijit+Bhatt+and+Srishti+Setia.+Ghurchadhi+and+Reception+in+Zirakpur,+Punjab.&location=Zirakpur,+Punjab',
  days: [
    {
      id: 'day-3',
      pill: 'DAY 03',
      pillClass: 'pill-rani',
      heading: 'Sunday, 24th January 2027',
      sub: 'The Auspicious Wedding Day & Grand Reception',
      singleCard: true,
      events: [
        {
          id: 'ghurchadhi',
          theme: 'theme-rani',
          image: '/assets/Ghurchadhi-Groom-and-White-Mare-at-Twilight.png',
          imageAlt:
            'Decorated white wedding horse with rani pink and gold saddle under evening lanterns for the Ghurchadhi procession',
          hindiBadge: 'घुड़चढ़ी',
          title: 'Ghurchadhi',
          tagline: 'The royal procession echoing with dhol & cheer',
          date: 'Sunday, 24th January 2027',
          time: '6:00 PM',
          venue: 'Hotel Le Mirage, Old Ambala Road, Dhakoli, Zirakpur (Pb)',
          description:
            'Gather around with dhol beats and blessings as Abhijit sets off in grand traditional splendor toward the wedding celebration. Let the streets echo with laughter, music, and joyous footsteps as we celebrate the beginning of his beautiful forever.',
          mapQuery: 'Hotel+Le+Mirage+Old+Ambala+Road+Dhakoli+Zirakpur',
        },
      ],
      finaleEvent: {
        id: 'reception',
        theme: 'theme-wine',
        image: '/assets/Maroon-and-Gold-Wedding-Reception.jpeg',
        imageAlt:
          'Opulent candlelit Indian banquet courtyard with chandeliers, rani pink bougainvillea arches, and marigold accents',
        hindiBadge: 'स्वागत एवं प्रीति भोज',
        title: 'Reception & Dinner',
        tagline: 'An enchanting evening celebrating the newlyweds',
        date: 'Sunday, 24th January 2027',
        time: '8:00 PM Onwards',
        venue: 'Sekhon Banquet, Zirakpur-Kalka Highway',
        description:
          'Please grace the evening with your presence to bless the happy couple and share a celebratory dinner together.',
        mapQuery: 'Sekhon+Banquet+Zirakpur+Kalka+Highway',
      },
    },
  ],
  venues: [
    {
      id: 'hotel-le-mirage',
      icon: 'fa-solid fa-hotel',
      tag: 'SUN, 24 JAN',
      name: 'Hotel Le Mirage',
      shortAddr: 'Old Ambala Road, Dhakoli, Zirakpur (Pb)',
      fullAddr: 'Old Ambala Road, Dhakoli, Zirakpur (Pb)',
      eventsLabel: 'Ghurchadhi',
      query: 'Hotel+Le+Mirage+Old+Ambala+Road+Dhakoli+Zirakpur',
    },
    {
      id: 'sekhon-banquet',
      icon: 'fa-solid fa-champagne-glasses',
      tag: 'SUN, 24 JAN',
      name: 'Sekhon Banquet',
      shortAddr: 'Zirakpur-Kalka Highway',
      fullAddr: 'Zirakpur-Kalka Highway, Zirakpur, Punjab',
      eventsLabel: 'Reception & Dinner',
      query: 'Sekhon+Banquet+Zirakpur+Kalka+Highway',
    },
  ],
  contacts: [
    { display: '98161 31652', tel: '+919816131652' },
    { display: '97804 89827', tel: '+919780489827' },
    { display: '78378 46201', tel: '+917837846201' },
  ],
};

export function generateIcsContent() {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abhijit & Srishti Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:ghurchadhi-abhijit-srishti-2027@invite',
    'DTSTART:20270124T123000Z',
    'DTEND:20270124T140000Z',
    'SUMMARY:Ghurchadhi — Abhijit & Srishti',
    'LOCATION:Hotel Le Mirage, Old Ambala Road, Dhakoli, Zirakpur (Pb)',
    'DESCRIPTION:Ghurchadhi procession starting at 6:00 PM.',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:reception-abhijit-srishti-2027@invite',
    'DTSTART:20270124T143000Z',
    'DTEND:20270124T183000Z',
    'SUMMARY:Reception & Dinner — Abhijit & Srishti',
    'LOCATION:Sekhon Banquet, Zirakpur-Kalka Highway',
    'DESCRIPTION:Grand Reception & Dinner starting at 8:00 PM.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
