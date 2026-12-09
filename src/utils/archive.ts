import articlesData from '../data/articles.json';
import booksData from '../data/books.json';
import conceptsData from '../data/concepts.json';
import quotesData from '../data/quotes.json';
import scholarsData from '../data/scholars.json';
import type { Article, Book, Concept, Quote, Scholar } from '../types/archive';

export const books = booksData as Book[];
export const articles = articlesData as Article[];
export const concepts = conceptsData as Concept[];
export const scholars = scholarsData as Scholar[];
export const quotes = quotesData as Quote[];

export function getBookById(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function getConceptById(id: string): Concept | undefined {
  return concepts.find((c) => c.id === id);
}

export function getScholarById(id: string): Scholar | undefined {
  return scholars.find((s) => s.id === id);
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

export function getQuoteById(id: string): Quote | undefined {
  return quotes.find((q) => q.id === id);
}

export function getBooksByIds(ids: string[]): Book[] {
  return ids.map(getBookById).filter((b): b is Book => Boolean(b));
}

export function getConceptsByIds(ids: string[]): Concept[] {
  return ids.map(getConceptById).filter((c): c is Concept => Boolean(c));
}

export function getScholarsByIds(ids: string[]): Scholar[] {
  return ids.map(getScholarById).filter((s): s is Scholar => Boolean(s));
}

export function getArticlesByIds(ids: string[]): Article[] {
  return ids.map(getArticleById).filter((a): a is Article => Boolean(a));
}

export function getQuotesByIds(ids: string[]): Quote[] {
  return ids.map(getQuoteById).filter((q): q is Quote => Boolean(q));
}

export function formatEpistemicLayer(layer: Quote['epistemicLayer']): string {
  switch (layer) {
    case 'direct-quotation':
      return 'Direct Quotation';
    case 'authors-argument':
      return "Author's Argument";
    case 'editorial-interpretation':
      return 'Editorial Interpretation';
    case 'scholarly-commentary':
      return 'Scholarly Commentary';
  }
}
