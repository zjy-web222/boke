import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site";

export type ProfileData = {
  name: string;
  title: string | null;
  bio: string;
  avatarUrl: string | null;
  email: string | null;
  github: string | null;
  twitter: string | null;
  location: string | null;
};

export async function getProfile(): Promise<ProfileData> {
  if (!process.env.DATABASE_URL) {
    return {
      name: siteConfig.author.name,
      title: siteConfig.author.title,
      bio: siteConfig.author.bio,
      avatarUrl: siteConfig.author.avatarUrl || null,
      email: siteConfig.author.email,
      github: siteConfig.author.github,
      twitter: siteConfig.author.twitter || null,
      location: siteConfig.author.location,
    };
  }

  try {
    const profile = await prisma.profile.findUnique({
      where: { id: "default" },
    });

    if (!profile) {
      return {
        name: siteConfig.author.name,
        title: siteConfig.author.title,
        bio: siteConfig.author.bio,
        avatarUrl: siteConfig.author.avatarUrl || null,
        email: siteConfig.author.email,
        github: siteConfig.author.github,
        twitter: siteConfig.author.twitter || null,
        location: siteConfig.author.location,
      };
    }

    return profile;
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return {
      name: siteConfig.author.name,
      title: siteConfig.author.title,
      bio: siteConfig.author.bio,
      avatarUrl: siteConfig.author.avatarUrl || null,
      email: siteConfig.author.email,
      github: siteConfig.author.github,
      twitter: siteConfig.author.twitter || null,
      location: siteConfig.author.location,
    };
  }
}
