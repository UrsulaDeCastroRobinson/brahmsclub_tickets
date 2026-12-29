import React from "react";
import ResponsiveContainer from "../components/ResponsiveContainer";
import Link from "next/link";
import styles from "../styles/WhyBrahms.module.css";

export default function WhyBrahms() {
  return (
    <ResponsiveContainer>
      <main className={styles.page}>
        <h1 className={`club-title ${styles.title}`}>Why Brahms</h1>
        <article className={styles.essay}>
          <p>This story has two harbours.</p>

          <p>
            Brahms was invited to England in 1877 to receive an honorary doctorate. Sir Charles Villiers Stanford recorded that “Curiously enough he told Mr. John Farmer that his chief interest in London would be to explore the East End and the Docks.” Perhaps he imagined something like his childhood Hamburg: the forests of masts, the drifting mist, the bustling pubs. The journey never took place. Yet now his music calls us here.
          </p>

          <p>
            The Enlightenment brought with it a peculiar estrangement. As we strove to tighten a grasp on nature, we gradually slipped our moorings. The Satanic mills arrived. The heavens became space; magic became matter. The harsh gaze of reason pierced mysteries and uncovered pistons.
          </p>

          <p>
            Romanticism mistrusted this pursuit of clarity. It relished the unknowable and believed in the <em>Ur</em>, the primordial source from which existence organically unfolds. Goethe&apos;s <em>Urpflanze</em>, the mythical archetypal plant, expressed an intuition that beneath the multiplicity of surface forms with which the Enlightenment grappled and categorised lay a profound and invisible unity.
          </p>

          <p>
            It seemed Spirit was evaporating. But the Romantics knew it always remains.
          </p>

          <p>
            In Caspar David Friedrich&apos;s <em>Wanderer above the Sea of Fog</em>, a solitary figure contemplates a vast landscape. We cannot see his face. We know nothing of him. Yet we feel, with an almost uncanny certainty, something of his wonder. In contemplating the same mystery, we enter into communion with him. For a moment, the distinction between the stranger, ourselves and the world before us seems to dissolve.
          </p>

          <p>
            It is this communion that Brahms, perhaps more profoundly than any other Romantic composer, makes accessible through music.
          </p>

          <p>
            In the elemental struggles of the Piano Quintet in F minor, the extraordinary vitality of the String Quintet in G major, and the longing calls of the Clarinet Quintet, we encounter forces whose origins lie deeper. A melody emerges that had been waiting for us long before our birth. A forgotten chaconne sways beneath the surface.
          </p>

          <p>
            Such music gives us sustenance. It unlocks deep caverns of energy while our bright screens scream at us to look the other way.
          </p>

          <p>
            Now, with the arrival of artificial intelligence, we yearn - urgently, compulsively - for that mysterious animating spark. Brahms touched its source; thereto his music a careworn map. The invisible worlds into which it admits us have never been more precious.
          </p>

          <p>
            Beneath the dark oak panelling in St Katharines, an ancient dance continues within the music of Brahms, carrying the memory of centuries. Other souls, long departed, they too felt its rhythm. And here, on the shores of our glowing harbour, Brahms now affords us glimpses of the enchanted world which he doggedly explored in defiance of the bleaching light of reason.
          </p>
        </article>
        <Link className="back-link" href="/">← Back to Home</Link>
      </main>
    </ResponsiveContainer>
  );
}
