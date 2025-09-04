export class Article {
  id: string;
  title: string;
  body: string | null;
  link: string;
  pubDate: Date;
  gradeType_id: string;
  newspaper_id: string;
  country_id: string;
  moderator: string | null;
  gradeDate: Date | null;
  image_link: string | null;
  original_language: string | null;
  translated_article: string | null;
  translated_title: string | null;
  articleTags: string[] | null;

  constructor(
    id: string,
    title: string,
    body: string | null,
    link: string,
    pubDate: Date,
    gradeType_id: string,
    newspaper_id: string,
    country_id: string,
    moderator: string | null,
    gradeDate: Date | null,
    image_link: string | null,
    original_language: string | null,
    translated_article: string | null,
    translated_title: string | null,
    articleTags: string[] | null
  ) {
    this.id = id;
    this.title = title;
    this.body = body;
    this.link = link;
    this.pubDate = pubDate;
    this.gradeType_id = gradeType_id;
    this.newspaper_id = newspaper_id;
    this.country_id = country_id;
    this.moderator = moderator;
    this.gradeDate = gradeDate;
    this.image_link = image_link;
    this.original_language = original_language;
    this.translated_article = translated_article;
    this.translated_title = translated_title;
    this.articleTags = articleTags;
  }
} 