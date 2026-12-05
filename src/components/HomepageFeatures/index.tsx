import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  image: string;
  imageAlt: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Project Documentation',
    image: '/img/homepage-projects-illustration.png',
    imageAlt: 'Stylized illustration of a desktop clock and a four-legged robot',
    description: (
      <>
        Hardware, firmware, and build notes for the Interactive Desktop Clock and Quadruped Spider Robot.
      </>
    ),
  },
  {
    title: 'Security Tools',
    image: '/img/homepage-security-tools-illustration.png',
    imageAlt: 'Stylized network analysis workstation with packet capture and security motifs',
    description: (
      <>
        Step-by-step guides to the security tools documented here, including Wireshark.
      </>
    ),
  },
];

function Feature({title, image, imageAlt, description}: FeatureItem) {
  return (
    <div className={clsx('col col--6')}>
      <div className="text--center">
        <img className={styles.featureImage} src={image} alt={imageAlt} />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
