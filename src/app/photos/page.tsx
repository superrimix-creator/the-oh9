import type { Metadata } from "next";
import Link from "next/link";
import { PhotoArchive } from "@/components/photos/PhotoArchive";
import {getHomepagePhotos} from "@/sanity/lib/photos";
import { photos as originals } from "@/data/photos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Photos",
  description: "The official THE OH9 photo archive.",
  alternates: {
    canonical: "/photos",
  },
};

export const revalidate = 60;
export default async function PhotosPage() {
  const published = await getHomepagePhotos();
  const photos = published.length ? published : originals;
  return (
    <main className={styles.page} id="main-content">
      <header className={styles.topbar}>
        <Link href="/" aria-label="THE OH9 홈">
          <span>THE</span>
          <strong>OH9</strong>
        </Link>
        <Link href="/">BACK TO HOME</Link>
      </header>

      <div className={styles.intro}>
        <p>
          01 <span>PHOTO ARCHIVE</span>
        </p>
        <h1>PHOTOS</h1>
        <p className={styles.description}>
          Matchdays, international duty and the work between them.
        </p>
      </div>

      <PhotoArchive photos={photos} />
    </main>
  );
}
