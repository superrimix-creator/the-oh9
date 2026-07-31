import Image from "next/image";
import { stories as defaultStories } from "@/data/stories";
import type { Story } from "@/types/content";
import styles from "./Stories.module.css";

type StoriesProps = {
  stories?: Story[];
};

export function Stories({ stories = defaultStories }: StoriesProps) {
  const [featured, ...rest] = stories;

  if (!featured) {
    return null;
  }

  return (
    <section
      className={styles.stories}
      id="stories"
      aria-labelledby="stories-title"
    >
      <header className={styles.header}>
        <p className={styles.label}>
          <span>05</span>
          LATEST STORIES
        </p>
        <h2 id="stories-title">STORIES</h2>
        <p className={styles.count}>
          {String(stories.length).padStart(2, "0")} — LATEST
        </p>
      </header>

      <article className={styles.featured}>
        <div className={styles.featuredImage}>
          <Image
            src={featured.image.src}
            alt={featured.image.alt}
            width={featured.image.width}
            height={featured.image.height}
            sizes="(max-width: 767px) 100vw, 66vw"
          />
        </div>
        <div className={styles.featuredCopy}>
          <p className={styles.meta}>
            <span>{featured.type}</span>
            <time dateTime={featured.publishedAt.replaceAll(".", "-")}>
              {featured.publishedAt}
            </time>
          </p>
          <h3>{featured.title}</h3>
          <p className={styles.summary}>{featured.summary}</p>
          <span className={styles.readMore}>READ STORY →</span>
        </div>
      </article>

      <div className={styles.list}>
        {rest.map((story, index) => (
          <article className={styles.story} key={story.id}>
            <span className={styles.index}>
              {String(index + 2).padStart(2, "0")}
            </span>
            <p className={styles.meta}>
              <span>{story.type}</span>
              <time dateTime={story.publishedAt.replaceAll(".", "-")}>
                {story.publishedAt}
              </time>
            </p>
            <h3>{story.title}</h3>
            <div className={styles.thumbnail}>
              <Image
                src={story.image.src}
                alt=""
                width={story.image.width}
                height={story.image.height}
                sizes="(max-width: 767px) 34vw, 13vw"
              />
            </div>
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

