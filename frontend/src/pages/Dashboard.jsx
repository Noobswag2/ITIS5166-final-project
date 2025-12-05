export default function Dashboard() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Generative AI Innovation Summary</h1>

      <p style={styles.text}>
        Claude 3.5 Sonnet, released by Anthropic, represents one of the most significant
        advancements in generative AI within the past six months. Designed as a highly capable,
        multipurpose language model, Claude 3.5 Sonnet combines rapid inference speeds with
        impressive reasoning, comprehension, and problem-solving abilities. According to
        Anthropic, this version delivers major improvements in coding assistance, document
        analysis, and structured planning tasks—areas where previous models often struggled.
        It provides more accurate responses, handles longer and more detailed instructions,
        and maintains more consistent context awareness during extended interactions.
        One of the model’s most notable strengths is its enhanced ability to interpret charts,
        data tables, research summaries, and complex multi-step workflows. These improvements
        make it especially valuable in professional environments where accuracy and reliability
        are essential. Claude 3.5 Sonnet also introduces improved safety and alignment features
        designed to reduce harmful, misleading, or unintended outputs. This is increasingly
        important as AI systems become more powerful and widely deployed across sensitive
        domains. Beyond raw performance, Claude 3.5 Sonnet demonstrates how rapidly modern
        generative AI models are evolving and how new architectural enhancements continue to
        push boundaries in intelligence, speed, and real-world applicability. Its release
        showcases the ongoing competition among leading AI labs and highlights the accelerating
        pace of innovation that is shaping the next generation of AI-powered tools and
        applications.
      </p>

      <p style={styles.source}>
        <strong>Source:</strong>{" "}
        <a
          href="https://www.anthropic.com/news/claude-3-5-sonnet"
          target="_blank"
          rel="noopener noreferrer"
        >
          Anthropic – Claude 3.5 Sonnet Release
        </a>
      </p>

      <h2 style={styles.subheading}>Technical Aspects of This Project</h2>

      <p style={styles.text}>
        This full-stack SPA uses React (Vite) for the frontend and Node.js/Express for the
        backend, communicating through RESTful HTTP requests. MongoDB stores application data,
        and JWT authentication ensures secure access to protected routes. Chart data is fetched
        asynchronously from backend endpoints and rendered using Chart.js. The interface follows
        ADA/WCAG accessibility principles, including keyboard-friendly navigation and UNC
        Charlotte–inspired color themes. The entire system is deployed on a single DigitalOcean
        droplet, with NGINX serving the frontend on port 80 and PM2 managing the backend on port
        3000 to maintain continuous uptime.
      </p>
    </div>
  );
}

const styles = {
  container: { padding: "20px", maxWidth: "900px", margin: "auto" },
  heading: { color: "#046A38" },
  subheading: { color: "#046A38" },
  text: { fontSize: "18px", lineHeight: "1.6" },
  source: { marginTop: "20px", fontSize: "16px" }
};
