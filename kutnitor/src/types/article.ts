import type { Tag } from "./tag";

export class Article {
  id: string;
  title: string;
  body: string;
  link: string;
  pubDate: Date;
  gradeType?: string;
  country: string;
  newspaper: string;
  translated_article?: string;
  translated_title?: string;
  tags: Tag[];

  constructor(
    id: string,
    title: string,
    link: string,
    pubDate: Date,
    body: string,
    tags: Tag[] = [],
    country: string,
    newspaper: string,
    gradeType?: string,
    translated_article?: string,
    translated_title?: string,
  ) {
    this.id = id;
    this.title = title;
    this.link = link;
    this.pubDate = pubDate;
    this.body = body;
    this.country = country;
    this.newspaper = newspaper;
    this.gradeType = gradeType;
    this.translated_article = translated_article;
    this.translated_title = translated_title;
    this.tags = tags;
  }

  static fromJSON(json: any): Article {
    return new Article(
      json.id,
      json.title,
      json.link,
      new Date(json.pubDate),
      json.body,
      json.tags ? json.tags : [],
      json.country,
      json.newspaper,
      json.gradeType,
      json.translated_article,
      json.translated_title,
    );
  }

  public toJSON(): any {
    return {
      id: this.id,
      title: this.title,
      link: this.link,
      pubDate: this.pubDate.toISOString(),
      body: this.body,
      country: this.country,
      newspaper: this.newspaper,
      gradeType: this.gradeType,
      translated_article: this.translated_article,
      translated_title: this.translated_title,
      tags: this.tags.map(tag => ({ id: tag.id, name: tag.name })),
    };
  }
}