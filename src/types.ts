export type LanguageMode = 'te' | 'en' | 'bilingual';

export interface ChakraGate {
  number: number;
  teluguName: string;
  englishName: string;
  teluguSub: string;
  englishSub: string;
  sanskritName: string;
  ashtaLakshmiTelugu: string;
  ashtaLakshmiEnglish: string;
  elementTelugu: string;
  elementEnglish: string;
  significanceTelugu: string;
  significanceEnglish: string;
  gateType: 'internal' | 'consent' | 'void';
  color: string;
  symbol: string;
  frequency: number;
}

export interface RealizationStage {
  id: 'body' | 'energy' | 'void';
  titleTelugu: string;
  titleEnglish: string;
  identityTelugu: string;
  identityEnglish: string;
  guruFormTelugu: string;
  guruFormEnglish: string;
  descriptionTelugu: string;
  descriptionEnglish: string;
  realizationQuoteTelugu: string;
  realizationQuoteEnglish: string;
}

export interface TrinityEntity {
  id: 'father' | 'mother' | 'child';
  roleTelugu: string;
  roleEnglish: string;
  cosmicIdentityTelugu: string;
  cosmicIdentityEnglish: string;
  symbolicMeaningTelugu: string;
  symbolicMeaningEnglish: string;
  keyPrincipleTelugu: string;
  keyPrincipleEnglish: string;
  dialogueTelugu: string;
  dialogueEnglish: string;
}
