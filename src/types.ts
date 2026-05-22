export interface BookMetadata {
  id: string;
  fileName: string;
  fileSize: string;
  pageCount: string;
  createDate: string;
  creator: string;
  modifyDate: string;
  producer: string;
  bookTitle: string;
  year: string;
  author: string;
  originLocation: string;
  scanningLocation: string;
  distributionLocation: string;
}

export interface JourneyStep {
  id: number;
  title: string;
  titleMs: string; // Malay/Indonesian translation matches user query
  location: string;
  coordinates: { x: number; y: number };
  description: string;
  duration: string;
  mediaType: string;
  evidence: string;
}
