import React from "react";
import ResponsiveContainer from "../components/ResponsiveContainer";
import Link from "next/link";
import Image from "next/image";
import styles from "../styles/VenuePiano.module.css";

export default function VenuePiano() {
  return (
    <ResponsiveContainer>
      <main className={styles.page}>
        <h1 className={`club-title ${styles.title}`}>Venue / Piano</h1>

        <section className={styles.section}>
          <h2>Piano</h2>
          <div className={styles.pianoStage}>
            <Image
              src="/images/bluthner-painting.png"
              alt="Blüthner grand piano against the Wanderer cloud background"
              width={1484}
              height={1060}
              className={styles.pianoImage}
            />
          </div>
          <p>
            The Brahms Club has supported St Katharines with the acquisition of a fine Blüthner grand piano. This 1924 instrument was recently restored. Its round, singing middle register and luminous upper register make this instrument especially well suited to Brahms&apos; chamber works
          </p>
        </section>

        <section className={styles.section}>
          <h2>Venue</h2>
          <div className={styles.venueImages}>
            <Image
              src="/images/chapel-painting.png"
              alt="The chapel at the Royal Foundation of St Katharine"
              width={1535}
              height={1024}
              className={styles.venueImage}
            />
            <Image
              src="/images/rfsk-painting.png"
              alt="Gardens at the Royal Foundation of St Katharine"
              width={1534}
              height={1025}
              className={styles.venueImage}
            />
          </div>
          <p>
            Founded in 1147 by Queen Matilda, the Royal Foundation of St Katharine is one of England’s oldest religious foundations. Originally established beside the Tower of London to care for the poor and infirm, it enjoys the rare ecclesiastical status of a Royal Peculiar, a distinction it shares with Westminster Abbey and St George’s Chapel, Windsor. Although belonging to the Anglican tradition, it falls directly under the jurisdiction of the Crown rather than that of a diocesan bishop, reflecting its historic royal patronage and ecclesiastical independence.
          </p>
          <p>
            Today, nestled within peaceful gardens in Limehouse, the Foundation continues its centuries-old mission of worship, hospitality and charitable service. Its Grade II* listed chapel, with medieval choir stalls, oak panelling and intimate proportions, offers an atmospheric setting for chamber music. The audience sit around the central rosette in close communion with the performers and, we sometimes sense, the Great Man: Brahms.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Directions</h2>
          <div className={styles.directions}>
            <Image
              src="/images/map.jpg"
              alt="Map showing the Royal Foundation of St Katharine and Limehouse station"
              width={743}
              height={461}
              className={styles.venueImage}
            />
          </div>
          <p>
            Address: 2 Butcher Row, London E14 8DS. Closest station: Limehouse DLR. Parking: yes at venue.
          </p>
        </section>

        <Link className="back-link" href="/">← Back to Home</Link>
      </main>
    </ResponsiveContainer>
  );
}
