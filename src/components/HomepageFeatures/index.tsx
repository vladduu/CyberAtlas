import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  visual: 'projects' | 'security';
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Project Documentation',
    visual: 'projects',
    description: (
      <>
        Hardware, firmware, and build notes for the Interactive Desktop Clock and Quadruped Spider Robot.
      </>
    ),
  },
  {
    title: 'Security Tools',
    visual: 'security',
    description: (
      <>
        Step-by-step guides to the security tools documented here, including Wireshark.
      </>
    ),
  },
];

function Feature({title, visual, description}: FeatureItem) {
  return (
    <article className={styles.featureCard}>
      <div className={styles.featureCardInner}>
        <div
          className={clsx(
            styles.cardVisual,
            visual === 'projects' ? styles.cardVisualProjects : styles.cardVisualSecurity,
          )}
          aria-hidden="true">
          <div className={styles.visualTopBar}>
            <span />
            <span />
            <span />
            <i />
          </div>
          {visual === 'projects' ? (
            <div className={styles.projectDiagram}>
              <div className={styles.clockShape}>
                <span className={styles.clockHandShort} />
                <span className={styles.clockHandLong} />
                <span className={styles.clockCenter} />
              </div>
              <div className={styles.robotShape}>
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className={styles.projectTrace} />
            </div>
          ) : (
            <div className={styles.securityDiagram}>
              <div className={styles.networkNodes}>
                <span />
                <span />
                <span />
                <span />
                <i />
              </div>
              <div className={styles.packetPanel}>
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className={styles.securityRing} />
            </div>
          )}
        </div>
        <div className={styles.featureContent}>
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </div>
      </div>
    </article>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.featureGrid}>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
