import Link from "next/link";
import { workflowTemplate, downloadFileName, huggingFaceModelDocs } from "@/lib/template";

const sections = [
  {
    title: "Autonomous Conversation Drafting",
    description:
      "Leverages Hugging Face free-tier instruction models to script a vivid, carousel-ready chat between two creative personas."
  },
  {
    title: "Image Moodboards On-The-Fly",
    description:
      "Each message is paired with a Pollinations-generated visual prompt, yielding consistent art direction without paid credits."
  },
  {
    title: "Markdown + Data URI Output",
    description:
      "Produces a ready-to-publish transcript with inline image previews and data URIs for downstream automations."
  }
];

const nodes = workflowTemplate.nodes.map((node) => ({
  id: node.id,
  name: node.name,
  type: node.type,
  description: (() => {
    switch (node.name) {
      case "Manual Trigger":
        return "Kick off the workflow on demand while prototyping conversation flows.";
      case "Conversation Settings":
        return "Central place to adjust topic, tone, personas, stylistic direction, and message count.";
      case "Build Generation Prompt":
        return "Compiles a strict schema prompt for the language model, enforcing JSON output.";
      case "Generate Conversation (HF)":
        return "Calls the selected Hugging Face text model using your API token.";
      case "Merge Prompt Context":
        return "Re-attaches your original context to the model response for downstream parsing.";
      case "Parse Conversation JSON":
        return "Validates and normalises the AI response into message items with Pollinations prompts.";
      case "Generate Image (Pollinations)":
        return "Fetches free image renders for each message using the public Pollinations endpoint.";
      case "Assemble Transcript":
        return "Converts messages into a markdown-friendly payload with data URIs for quick sharing.";
      default:
        return "Workflow building block.";
    }
  })()
}));

const snippet = JSON.stringify(
  {
    participants: {
      topic: workflowTemplate.nodes[1]?.parameters?.values?.string?.[0]?.value,
      imageStyle: workflowTemplate.nodes[1]?.parameters?.values?.string?.[4]?.value
    },
    messagePreview: "{ speaker, text, imagePrompt }"
  },
  null,
  2
);

export default function Page() {
  return (
    <main
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "3.5rem 1.5rem 4rem",
        display: "flex",
        flexDirection: "column",
        gap: "3rem"
      }}
    >
      <section
        style={{
          display: "grid",
          gap: "1.25rem",
          textAlign: "left"
        }}
      >
        <span
          style={{
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "#2563eb"
          }}
        >
          n8n automation kit
        </span>
        <h1
          style={{
            fontSize: "2.75rem",
            lineHeight: 1.1,
            margin: 0
          }}
        >
          AI image-driven chat template for n8n
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            color: "#334155",
            maxWidth: "640px"
          }}
        >
          Spin up carousel-ready conversations that blend vivid dialogue with matching AI visuals.
          This reusable n8n workflow pulls structured chat copy from Hugging Face models and pairs
          every line with free Pollinations renders, so you can storyboard content without burning
          credits.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem"
          }}
        >
          <Link
            href="/api/template"
            prefetch={false}
            style={{
              background: "#2563eb",
              color: "#fff",
              padding: "0.85rem 1.5rem",
              borderRadius: "0.75rem",
              fontWeight: 600,
              boxShadow: "0 10px 30px rgba(37, 99, 235, 0.25)"
            }}
          >
            Download n8n Template
          </Link>
          <a
            href={huggingFaceModelDocs}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.85rem 1.5rem",
              borderRadius: "0.75rem",
              border: "1px solid #cbd5f5",
              fontWeight: 600,
              color: "#1e293b"
            }}
          >
            Explore compatible models
          </a>
        </div>
        <code
          style={{
            display: "block",
            background: "#0f172a",
            color: "#e2e8f0",
            padding: "1.25rem",
            borderRadius: "0.85rem",
            fontSize: "0.9rem",
            lineHeight: 1.6,
            maxWidth: "540px"
          }}
        >
          {`GET /api/template → ${downloadFileName}`}
        </code>
      </section>

      <section
        style={{
          display: "grid",
          gap: "1.5rem"
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.9rem"
          }}
        >
          What&apos;s inside the automation
        </h2>
        <div
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))"
          }}
        >
          {sections.map((section) => (
            <article
              key={section.title}
              style={{
                background: "#fff",
                borderRadius: "1rem",
                padding: "1.5rem",
                border: "1px solid #e2e8f0",
                boxShadow: "0 12px 24px -18px rgba(15, 23, 42, 0.35)"
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                  fontSize: "1.2rem"
                }}
              >
                {section.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "#475569",
                  fontSize: "0.98rem",
                  lineHeight: 1.55
                }}
              >
                {section.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: "1.25rem",
          background: "#0f172a",
          color: "#e2e8f0",
          padding: "2rem",
          borderRadius: "1.2rem"
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.9rem"
          }}
        >
          Setup checklist
        </h2>
        <ol
          style={{
            margin: 0,
            paddingLeft: "1.5rem",
            display: "grid",
            gap: "0.75rem",
            fontSize: "1rem"
          }}
        >
          <li>Save your Hugging Face API token in n8n as an environment variable named HUGGINGFACE_API_KEY.</li>
          <li>Import the downloaded JSON into n8n via Templates → Upload Template.</li>
          <li>Tweak the Conversation Settings node to change personas, tone, and desired message count.</li>
          <li>Run the workflow manually to generate the transcript and pollinations preview images.</li>
          <li>Pipe the Markdown output into Notion, Slack, or any downstream channel you prefer.</li>
        </ol>
      </section>

      <section
        style={{
          display: "grid",
          gap: "1.5rem"
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.9rem"
          }}
        >
          Workflow anatomy
        </h2>
        <div
          style={{
            display: "grid",
            gap: "1rem"
          }}
        >
          {nodes.map((node) => (
            <div
              key={node.id}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "1rem",
                background: "#fff",
                padding: "1rem 1.25rem",
                display: "grid",
                gap: "0.4rem"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.95rem",
                  color: "#475569"
                }}
              >
                <strong style={{ fontSize: "1.05rem", color: "#0f172a" }}>{node.name}</strong>
                <span
                  style={{
                    fontFamily: "var(--font-mono, 'Menlo', 'Monaco', monospace)",
                    fontSize: "0.8rem",
                    background: "#e0f2fe",
                    color: "#0369a1",
                    padding: "0.2rem 0.55rem",
                    borderRadius: "999px"
                  }}
                >
                  {node.type.replace("n8n-nodes-base.", "")}
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  color: "#475569",
                  fontSize: "0.95rem",
                  lineHeight: 1.55
                }}
              >
                {node.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: "1rem",
          background: "#f1f5f9",
          padding: "1.75rem",
          borderRadius: "1.2rem"
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.9rem"
          }}
        >
          JSON payload preview
        </h2>
        <p
          style={{
            margin: 0,
            color: "#475569",
            fontSize: "0.95rem"
          }}
        >
          The workflow enforces a predictable schema so you can drive downstream automations without extra cleanup.
        </p>
        <pre
          style={{
            margin: 0,
            background: "#0f172a",
            color: "#94a3b8",
            padding: "1.2rem",
            borderRadius: "1rem",
            overflowX: "auto",
            fontSize: "0.9rem",
            lineHeight: 1.55
          }}
        >
          <code>{snippet}</code>
        </pre>
      </section>
    </main>
  );
}
