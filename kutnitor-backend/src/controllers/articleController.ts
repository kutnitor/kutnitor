import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const getLatestArticle = async (_: Request, res: Response) => {
  const article = await prisma.articles.findFirst({
    where: { gradeTypes: { type: "Ungraded" } },
    orderBy: { pubDate: "desc" },
    include: {
      newspapers: {
        select: {
          name: true,
        },
      },
      countries: {
        select: {
          name: true,
        },
      },
    }
  });
  if (!article) {
    res.status(404).json({ error: "No articles found" });
  }
  res.json(formatArticle(article));
};

export const getOldestArticle = async (_: Request, res: Response) => {
  const article = await prisma.articles.findFirst({
    where: { gradeTypes: { type: "Ungraded" } },
    orderBy: { pubDate: "asc" },
    include: {
      newspapers: {
        select: {
          name: true,
        },
      },
      countries: {
        select: {
          name: true,
        },
      },
    }
  });
  if (!article) {
    res.status(404).json({ error: "No articles found" });
  }
  res.json(formatArticle(article));
};

export const getLatestArticleOfCountry = async (req: Request, res: Response) => {
  const { country } = req.params;
  const article = await prisma.articles.findFirst({
    where: { country_id: country, gradeTypes: { type: "Ungraded" } },
    orderBy: { pubDate: "desc" },
    include: {
      newspapers: {
        select: {
          name: true,
        },
      },
      countries: {
        select: {
          name: true,
        },
      },
    }
  });
  if (!article) {
    res.status(404).json({
      error: "NO_ARTICLE_FOR_COUNTRY",
      message: `No articles found for country: ${country}`,
    });
    return;
  }
  res.json(formatArticle(article));
}

export const getOldestArticleOfCountry = async (req: Request, res: Response) => {
  const { country } = req.params;
  const article = await prisma.articles.findFirst({
    where: { country_id: country, gradeTypes: { type: "Ungraded" } },
    orderBy: { pubDate: "asc" },
    include: {
      newspapers: {
        select: {
          name: true,
        },
      },
      countries: {
        select: {
          name: true,
        },
      },
    }
  });
  if (!article) {
    res.status(404).json({
      error: "NO_ARTICLE_FOR_COUNTRY",
      message: `No articles found for country: ${country}`,
    });
    return;
  }
  res.json(formatArticle(article));
};

const formatArticle = (article: any) => {
  return {
    id: article.id,
    title: article.title,
    link: article.link,
    pubDate: article.pubDate.toISOString(),
    body: article.body,
    country: article.countries.name,
    newspaper: article.newspapers.name,
    gradeType: article.gradeTypes?.type || null,
    translated_article: article.translated_article || null,
    translated_title: article.translated_title || null,
  }
}

export const gradeArticle = async (req: Request, res: Response) => {
  const body: {
    article_id: string;
    grade: string;
    moderator: string;
    tags: string[];
  } = req.body;

  const newGrade = await prisma.gradeTypes.findFirst({
    where: { type: body.grade },
  });

  await prisma.articleTags.deleteMany({
    where: {
      article_id: body.article_id,
    },
  });

  const updated = await prisma.articles.update({
      where: {
        id: body.article_id,
      },
      data: {
        gradeType_id: newGrade?.id,
        moderator: body.moderator || null,
        gradeDate: new Date(),
        articleTags: {
          create: body.tags.map((tagId: string) => ({
            tags: {
              connect: { id: tagId }
            }
          }))
        }
      }
    }
  );

  res.json(updated);
}