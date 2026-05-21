// Curated subset of NewsData.io supported values.
// See https://newsdata.io/documentation/#latest-news for full lists.

export interface Option {
  value: string;
  label: string;
  flag?: string;
}

export const COUNTRY_OPTIONS: Option[] = [
  { value: "us", label: "United States", flag: "🇺🇸" },
  { value: "gb", label: "United Kingdom", flag: "🇬🇧" },
  { value: "in", label: "India", flag: "🇮🇳" },
  { value: "ca", label: "Canada", flag: "🇨🇦" },
  { value: "au", label: "Australia", flag: "🇦🇺" },
  { value: "de", label: "Germany", flag: "🇩🇪" },
  { value: "fr", label: "France", flag: "🇫🇷" },
  { value: "es", label: "Spain", flag: "🇪🇸" },
  { value: "it", label: "Italy", flag: "🇮🇹" },
  { value: "jp", label: "Japan", flag: "🇯🇵" },
  { value: "cn", label: "China", flag: "🇨🇳" },
  { value: "kr", label: "South Korea", flag: "🇰🇷" },
  { value: "br", label: "Brazil", flag: "🇧🇷" },
  { value: "mx", label: "Mexico", flag: "🇲🇽" },
  { value: "ru", label: "Russia", flag: "🇷🇺" },
  { value: "ae", label: "UAE", flag: "🇦🇪" },
  { value: "sa", label: "Saudi Arabia", flag: "🇸🇦" },
  { value: "za", label: "South Africa", flag: "🇿🇦" },
  { value: "sg", label: "Singapore", flag: "🇸🇬" },
  { value: "id", label: "Indonesia", flag: "🇮🇩" },
  { value: "nl", label: "Netherlands", flag: "🇳🇱" },
  { value: "se", label: "Sweden", flag: "🇸🇪" },
  { value: "no", label: "Norway", flag: "🇳🇴" },
  { value: "pl", label: "Poland", flag: "🇵🇱" },
  { value: "tr", label: "Türkiye", flag: "🇹🇷" },
  { value: "il", label: "Israel", flag: "🇮🇱" },
  { value: "ng", label: "Nigeria", flag: "🇳🇬" },
  { value: "ar", label: "Argentina", flag: "🇦🇷" },
  { value: "ch", label: "Switzerland", flag: "🇨🇭" },
  { value: "ie", label: "Ireland", flag: "🇮🇪" },
];

export const CATEGORY_OPTIONS: Option[] = [
  { value: "business", label: "Business" },
  { value: "crime", label: "Crime" },
  { value: "domestic", label: "Domestic" },
  { value: "education", label: "Education" },
  { value: "entertainment", label: "Entertainment" },
  { value: "environment", label: "Environment" },
  { value: "food", label: "Food" },
  { value: "health", label: "Health" },
  { value: "lifestyle", label: "Lifestyle" },
  { value: "other", label: "Other" },
  { value: "politics", label: "Politics" },
  { value: "science", label: "Science" },
  { value: "sports", label: "Sports" },
  { value: "technology", label: "Technology" },
  { value: "top", label: "Top Stories" },
  { value: "tourism", label: "Tourism" },
  { value: "world", label: "World" },
];

export const LANGUAGE_OPTIONS: Option[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "it", label: "Italian" },
  { value: "pt", label: "Portuguese" },
  { value: "ru", label: "Russian" },
  { value: "ar", label: "Arabic" },
  { value: "hi", label: "Hindi" },
  { value: "zh", label: "Chinese" },
  { value: "ja", label: "Japanese" },
  { value: "ko", label: "Korean" },
  { value: "nl", label: "Dutch" },
  { value: "sv", label: "Swedish" },
  { value: "tr", label: "Turkish" },
  { value: "pl", label: "Polish" },
  { value: "id", label: "Indonesian" },
  { value: "he", label: "Hebrew" },
];

export const SENTIMENT_OPTIONS: Option[] = [
  { value: "positive", label: "Positive" },
  { value: "negative", label: "Negative" },
  { value: "neutral", label: "Neutral" },
];
