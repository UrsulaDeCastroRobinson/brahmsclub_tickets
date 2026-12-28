import React from "react";
import ResponsiveContainer from "../components/ResponsiveContainer";
import Link from "next/link";
import Image from "next/image";
import styles from "../styles/People.module.css";

export default function People() {
  return (
    <ResponsiveContainer>
      <main className={styles.page}>
        <h1 className="club-title">People</h1>
        <article className={styles.profile}>
          <h2>Jennifer Lee <span>(Artistic Director)</span></h2>
          <Image
            src="/images/jennifer-lee.jpg"
            alt="Jennifer Lee at a piano"
            width={1024}
            height={683}
            className={styles.portrait}
            priority
          />
          <p>Jennifer Lee (DMA., MMP (Guildhall Artist)) is the Brahms Club's Artistic Director.</p>
          <p>Jennifer Lee, DMA., MMP (Guildhall Artist)</p>
          <p>Since her critically acclaimed solo debut at Purcell Room, Southbank Centre (London), Ms. Lee continues to perform extensively at major venues in UK and abroad as a recitalist and chamber musician. She was successful in winning prizes at the 8th Scottish International Piano Competition, Royal Overseas League Competition, 2011 Dudley International Piano Competition, 2010 Academie Internationale de Musique Maurice Ravel, Myra Hess Award (MBF), Making Music Awards and First Prize at the Eastbourne Symphony Young Soloists Competition among others. She has recently completed her doctorate degree sponsored by Creative New Zealand at the Guildhall School of Music and Drama and City University London. Also a keen teacher, Jennifer has given lectures and masterclasses in the UK and New Zealand.</p>
        </article>
        <Link className="back-link" href="/">← Back to Home</Link>
      </main>
    </ResponsiveContainer>
  );
}
