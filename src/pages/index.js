import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout title="Credsys" description="Digital Lending Infrastructure">
      
      {/* HERO SECTION */}
      <header className={styles.heroBanner}>
        <div className="container">
          <h1 className={styles.heroTitle}>Credsys</h1>
          <p className={styles.heroSubtitle}>
            Powering Intelligent Digital Lending Infrastructure
          </p>
        </div>
      </header>

      <main>

        {/* INTRO SECTION */}
        <section className={styles.introSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>What is Credsys?</h2>
            <p className={styles.sectionDescription}>
              Credsys is a configurable digital lending platform designed to 
              automate and manage the entire loan lifecycle — from application 
              and approval to disbursement and repayment. Built for fintechs 
              and financial institutions, it enables scalable, intelligent, 
              and rule-driven lending operations.
            </p>
          </div>
        </section>

        {/* FLOATING CARDS SECTION */}
        <section className={styles.cardsSection}>
          <div className="container">
            <div className={styles.cardsGrid}>

              <div className={styles.card}>
                <div className={styles.icon}>📝</div>
                <span className={styles.step}> </span>
                <h3>Apply Online</h3>
                <p>
                  Complete our simple online application form in just minutes. 
                  No paperwork needed.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.icon}>✅</div>
                <span className={styles.step}> </span>
                <h3>Get Approved</h3>
                <p>
                  Our AI-powered system reviews your application instantly 
                  with most decisions made in minutes.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.icon}>💸</div>
                <span className={styles.step}> </span>
                <h3>Receive Funds</h3>
                <p>
                  Once approved, funds are transferred directly to your 
                  account within 24 hours.
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.icon}>📱</div>
                <span className={styles.step}> </span>
                <h3>Manage Online</h3>
                <p>
                  Track, manage and repay your loan through our intuitive 
                  online dashboard.
                </p>
              </div>

            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
}
