'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.scss';

export default function Hero() {
    return (
        <section className={styles.heroSection}>
            {/* Top Floral Border */}
            <div className={`${styles.floralBorder} ${styles.floralTop}`}>
                <Image
                    src="/images/flores-fondo.png"
                    alt="Flores Decorativas"
                    width={1920}
                    height={400} // Aspect ratio approximation, CSS will handle width
                    style={{ width: '100%', height: 'auto' }}
                    priority
                />
            </div>

            {/* Bottom Floral Border */}
            <div className={`${styles.floralBorder} ${styles.floralBottom}`}>
                <Image
                    src="/images/flores-fondo.png"
                    alt="Flores Decorativas"
                    width={1920}
                    height={400}
                    style={{ width: '100%', height: 'auto' }}
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className={styles.contentContainer}
            >
                {/* Silhouette Icon */}
                <div className={styles.silhouetteContainer}>
                    <Image
                        src="/images/sombra.png"
                        alt="Silhouette"
                        fill
                        style={{ objectFit: 'contain' }}
                    />
                </div>

                <h3 className={styles.invitationText}>
                    Nos complace invitarles a celebrar los XV Años de
                </h3>

                {/* Name in Script Font */}
                <h1 className={styles.celebrantName}>
                    Ivana Lourdes<br />Castellanos
                </h1>

                {/* Photo Frame */}
                <div className={styles.photoFrame}>
                    <Image
                        src="/images/foto1.jpeg"
                        alt="Ivana Lourdes Castellanos"
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </div>

                <div className={styles.saveTheDateContainer}>
                    <p className={styles.saveTheDateText}>Save the Date</p>
                    <p style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, letterSpacing: '1px' }}>25 / 07 / 26</p>
                </div>

                <div className={styles.detailsBox}>
                    <p style={{ fontSize: '1.1rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                        Vestimenta: Elegante
                    </p>

                    <p style={{ fontSize: '0.95rem', color: '#444' }}>
                        <span style={{ fontWeight: 'bold', display: 'block', marginBottom: '0.5rem', color: 'var(--color-gold)' }}>
                            Colores reservados para la Quinceañera:
                        </span>
                        Champagne, beige, ivory, dorado y negro
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
