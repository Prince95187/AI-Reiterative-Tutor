export interface Language {
  name: string;
  native: string;
  iso: string;
  bcp47: string;
}

export const INDIAN_LANGUAGES: Language[] = [
  { name: "Hindi", native: "हिंदी", iso: "hi", bcp47: "hi-IN" },
  { name: "Konkani", native: "कोंकणी", iso: "kok", bcp47: "kok-IN" },
  { name: "Kannada", native: "ಕನ್ನಡ", iso: "kn", bcp47: "kn-IN" },
  { name: "Dogri", native: "डोगरी", iso: "doi", bcp47: "doi-IN" },
  { name: "Bodo", native: "बड़ो", iso: "brx", bcp47: "brx-IN" },
  { name: "Urdu", native: "اردو", iso: "ur", bcp47: "ur-IN" },
  { name: "Tamil", native: "தமிழ்", iso: "ta", bcp47: "ta-IN" },
  { name: "Kashmiri", native: "कॉशुर", iso: "ks", bcp47: "ks-IN" },
  { name: "Assamese", native: "অসমীয়া", iso: "as", bcp47: "as-IN" },
  { name: "Bengali", native: "বাংলা", iso: "bn", bcp47: "bn-IN" },
  { name: "Marathi", native: "मराठी", iso: "mr", bcp47: "mr-IN" },
  { name: "Sindhi", native: "سنڌي", iso: "sd", bcp47: "sd-IN" },
  { name: "Maithili", native: "मैथिली", iso: "mai", bcp47: "mai-IN" },
  { name: "Punjabi", native: "ਪੰਜਾਬੀ", iso: "pa", bcp47: "pa-IN" },
  { name: "Malayalam", native: "മലയാളം", iso: "ml", bcp47: "ml-IN" },
  { name: "Manipuri", native: "মৈতৈলোন্", iso: "mni", bcp47: "mni-IN" },
  { name: "Telugu", native: "తెలుగు", iso: "te", bcp47: "te-IN" },
  { name: "Sanskrit", native: "संस्कृतम्", iso: "sa", bcp47: "sa-IN" },
  { name: "Nepali", native: "नेपाली", iso: "ne", bcp47: "ne-IN" },
  { name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ", iso: "sat", bcp47: "sat-IN" },
  { name: "Gujarati", native: "ગુજરાતી", iso: "gu", bcp47: "gu-IN" },
  { name: "Odia", native: "ଓଡ଼ିଆ", iso: "or", bcp47: "or-IN" },
];

export const DEFAULT_LANGUAGE = INDIAN_LANGUAGES[0];

export function getLanguageByIso(iso: string): Language | undefined {
  return INDIAN_LANGUAGES.find((lang) => lang.iso === iso);
}

export function getLanguageByName(name: string): Language | undefined {
  return INDIAN_LANGUAGES.find(
    (lang) => lang.name.toLowerCase() === name.toLowerCase()
  );
}
