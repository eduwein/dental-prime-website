export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Dental Prime",
  "url": "https://www.dentalprime.com.br",
  "logo": "https://www.dentalprime.com.br/assets/favicon.png",
  "image": "https://www.dentalprime.com.br/assets/Vivian - Clínica-25.jpg",
  "description": "Clínica odontológica especializada em implantes dentários, Invisalign, endodontia e periodontia em São Leopoldo/RS",
  "telephone": "+55-51-3037-4226",
  "email": "dentalprimesl@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Presidente Roosevelt, 811",
    "addressLocality": "São Leopoldo",
    "addressRegion": "RS",
    "postalCode": "93010-220",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "-29.76",
    "longitude": "-51.14"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:30",
      "closes": "11:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "13:30",
      "closes": "18:00"
    }
  ],
  "priceRange": "$$",
  "sameAs": [
    "https://www.instagram.com/dentalprimesl/",
    "https://www.facebook.com/DentalPrime.com.br/"
  ]
};

export const drEduardoSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Dr. Eduardo Weingaertner",
  "jobTitle": "Implantodontista e Ortodontista",
  "description": "Especialista em Implantodontia e Ortodontia (Invisalign) com mais de 15 anos de experiência",
  "telephone": "+55-51-99364-6178",
  "worksFor": {
    "@type": "Organization",
    "name": "Dental Prime"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Presidente Roosevelt, 811",
    "addressLocality": "São Leopoldo",
    "addressRegion": "RS",
    "addressCountry": "BR"
  },
  "sameAs": [
    "https://www.instagram.com/dr.eduardoweingaertner/",
    "https://www.facebook.com/dr.eduardoweingaertner/"
  ]
};

export const draVanessaSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Dra. Vanessa Salles Prauchner Weingaertner",
  "jobTitle": "Periodontista e Endodontista",
  "description": "Especialista em Periodontia e Endodontia (Tratamento de Canal)",
  "telephone": "+55-51-99364-6178",
  "worksFor": {
    "@type": "Organization",
    "name": "Dental Prime"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Presidente Roosevelt, 811",
    "addressLocality": "São Leopoldo",
    "addressRegion": "RS",
    "addressCountry": "BR"
  }
};
