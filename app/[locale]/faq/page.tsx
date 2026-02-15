import styles from "../../styles/pages/faq.module.css";

const FAQ_ITEMS = [
  {
    question: "Who can join the programs?",
    answer:
      "Our programs are open to women, youth, and families in Berlin who are looking for learning support, coaching, or community guidance.",
  },
  {
    question: "How do I register?",
    answer:
      "Use the contact form or send us an email. We will respond with available dates and the best fit for your goals.",
  },
  {
    question: "Do the workshops cost money?",
    answer:
      "Some workshops are funded and free of charge. Others may have a small participation fee. We always communicate this in advance.",
  },
  {
    question: "Can I volunteer or partner with you?",
    answer:
      "Yes! We welcome volunteers and partners. Send us a short message and we will get back to you with next steps.",
  },
  {
    question: "Do you offer German language support?",
    answer:
      "Yes, language learning and integration support are part of our core programs and workshops.",
  },
];

export default function FaqPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>FAQ</p>
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <p className={styles.subtitle}>
          Quick answers to the most common questions about our programs and
          workshops.
        </p>
      </header>

      <section className={styles.accordion}>
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className={styles.item}>
            <summary className={styles.question}>{item.question}</summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
