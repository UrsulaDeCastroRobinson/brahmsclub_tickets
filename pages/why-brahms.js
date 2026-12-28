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
          <p>There are two harbours in this story.</p>

          <p>
            Brahms was invited to England in 1877 to receive an honorary doctorate and Sir Charles Villiers Stanford recorded that “Curiously enough he told Mr. John Farmer that his chief interest in London would be to explore the East End and the Docks.” The journey never took place. Perhaps he recognised in the imagined landscape something of his native Hamburg: the forests of masts, the dark waters, the drifting mist. Across the intervening centuries, his music calls us here.
          </p>

          <p>
            The Enlightenment brought with it a peculiar estrangement. As man acquired mastery over nature, he gradually lost his sense of belonging to it. God receded from the European imagination, and with Him an entire spiritual cosmology through which human existence had acquired meaning. The heavens became space; creation became matter. Man found himself increasingly alone in a universe whose mysteries he could explain but no longer inhabit.
          </p>

          <p>
            Romanticism arose out of this spiritual homelessness. Its gaze turned towards the concealed origins of things: the <em>Ur</em>, the primordial source from which existence unfolds. Goethe&apos;s <em>Urpflanze</em>, the archetypal plant, expressed an intuition that beneath the bewildering multiplicity of nature there lay a profound and invisible unity.
          </p>

          <p>
            Had the spirit really departed from the world, or had we merely lost the faculty through which we perceived it?
          </p>

          <p>
            In Caspar David Friedrich&apos;s <em>Wanderer above the Sea of Fog</em>, a solitary figure contemplates an immeasurable landscape. We cannot see his face. We know nothing of him. Yet we recognise, with an almost uncanny certainty, something of his inward experience. In contemplating the same mystery, we enter into communion with him. For a moment, the distinction between the stranger, ourselves and the world before us seems to dissolve. We are not simply beholding beauty; we have become participants in it.
          </p>

          <p>
            It is this communion that Brahms, perhaps more profoundly than any other Romantic composer, makes accessible through music. There is a spiritual gravity in his work, a seriousness of intention that penetrates beneath the merely beautiful.
          </p>

          <p>
            In the dark, elemental struggles of the Piano Quintet in F minor, the extraordinary vitality of the String Quintet in G major, and the autumnal mysteries of the Clarinet Quintet, we encounter forces whose origins seem to lie deeper than individual emotion. A melody emerges as though it had been waiting for us long before our birth. A forgotten Chaconne moves beneath the surface.
          </p>

          <p>
            Such music gives us sustenance. It unearths caverns of energy that our alluring screens obscure.
          </p>

          <p>
            Now, with the arrival of artificial intelligence, we yearn, with an urgent compulsion, that mysterious spark which animates human existence. Brahms touched its source. What he discovered in the depths of his own being, he bequeathed to us in music; and the invisible worlds to which it admits us have perhaps never been more precious.
          </p>

          <p>
            Beneath the dark oak panelling in Limehouse, an ancient dance stirs within the music of Brahms, its grave, ceremonial tread carrying the memory of centuries. Other souls, long since departed, have felt its mysterious summons. And here, on the shores of our glowing harbour, Brahms invites glimpses of the enchanted world which he doggedly explored in defiance of the harsh light of reason.
          </p>
        </article>
        <Link className="back-link" href="/">← Back to Home</Link>
      </main>
    </ResponsiveContainer>
  );
}
