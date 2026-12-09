export type VerificationStatus = 'verified' | 'awaiting-source';

export type EpistemicLayer =
  | 'direct-quotation'
  | 'authors-argument'
  | 'editorial-interpretation'
  | 'scholarly-commentary';

export interface ChapterAnalysis {
  chapterNumber: number;
  title: string;
  summary: string;
  status: VerificationStatus;
  pageRange?: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  originalTitle: string;
  originalLanguage: string;
  publicationYear: number;
  englishPublicationYear?: number;
  publisher: string;
  translator: string;
  category: string;
  coverImage: string;
  featured: boolean;
  recentlyAdded: boolean;
  shortDescription: string;
  centralArgument: string;
  detailedSummary: string;
  chapters: ChapterAnalysis[];
  conceptIds: string[];
  scholarIds: string[];
  quoteIds: string[];
  relatedBookIds: string[];
  relatedArticleIds: string[];
  sourceReferences: string[];
  verificationStatus: VerificationStatus;
}

export type ArticleCategory =
  | 'Academic Article'
  | 'Essay'
  | 'Interview'
  | 'Book Review'
  | 'Critical Discussion';

export interface Article {
  id: string;
  title: string;
  author: string;
  publicationDate: string;
  publicationVenue: string;
  category: ArticleCategory;
  description: string;
  sourceUrl: string;
  conceptIds: string[];
  bookIds: string[];
  recentlyAdded: boolean;
}

export interface Concept {
  id: string;
  name: string;
  germanTerm?: string;
  theme: string;
  definition: string;
  detailedExplanation: string;
  centralArgument: string;
  bookIds: string[];
  quoteIds: string[];
  relatedConceptIds: string[];
  scholarIds: string[];
  verificationStatus: VerificationStatus;
}

export interface ScholarReference {
  bookId: string;
  note: string;
  pageReference: string;
  status: VerificationStatus;
}

export interface Scholar {
  id: string;
  name: string;
  lifespan: string;
  tradition: string;
  biography: string;
  majorContributions: string[];
  relevantWorks: string[];
  verifiedReferences: ScholarReference[];
  relationshipToHan: string;
  relationshipStatus: VerificationStatus;
  conceptIds: string[];
  bookIds: string[];
}

export interface Quote {
  id: string;
  text: string;
  bookId: string;
  conceptIds: string[];
  scholarIds: string[];
  pageReference: string;
  editionNote: string;
  epistemicLayer: EpistemicLayer;
  verificationStatus: VerificationStatus;
}

export type BookmarkItemType = 'book' | 'concept' | 'article' | 'scholar';

export interface BookmarkItem {
  id: string;
  type: BookmarkItemType;
  title: string;
  subtitle?: string;
  path: string;
  savedAt: string;
}
