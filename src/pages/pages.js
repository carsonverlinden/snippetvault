import React, { useState } from "react";
import { Container, Button, Card, Row, Col, ListGroup, Collapse, Badge } from "react-bootstrap";
import { FaInstagram, FaXTwitter, FaLinkedin, FaGithub, FaBriefcase, FaLocationDot, FaClock } from "react-icons/fa6";
import "./pages.css";

export const Home = () => (
  <div className="page-container">
    <Container className="py-5">
      <Row className="align-items-center">
        <Col md={7} className="mb-4">
          <h1 className="display-4 mb-3">Organize. Reuse. Ship Faster.</h1>
          <p className="lead">
            SnippetVault is a modern, searchable hub for your code snippets—built to help teams and
            solo developers capture best practices, reduce duplication, and accelerate delivery.
          </p>
          <p>
            Capture once, reuse everywhere. Standardize patterns, share knowledge, and keep your
            engineering workflow flowing.
          </p>
          <div className="d-flex gap-2 mt-3">
            <Button variant="primary" size="lg" href="/features">Explore Features</Button>
            <Button variant="outline-light" size="lg" href="/about">Why SnippetVault</Button>
          </div>
        </Col>
        <Col md={5}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Trusted by developers</Card.Title>
              <Card.Text>
                Built with reliability and simplicity at its core, SnippetVault helps keep your
                codebase consistent and your team aligned.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col md={12} className="mt-4">
          <div className="d-flex align-items-center footer-social mt-2">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /> @snippetvault</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter/X"><FaXTwitter /> @snippetvault</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /> SnippetVault</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /> github.com/snippetvault</a>
          </div>
        </Col>
      </Row>
    </Container>
  </div>
);

export const About = () => (
  <div className="page-container">
    <Container className="py-5">
      <Row>
        <Col md={7}>
          <h1 className="display-5 mb-3">Our Mission</h1>
          <p className="lead">
            Make code knowledge discoverable, reusable, and consistent—so developers spend more time
            building and less time searching, rewriting, or guessing.
          </p>
          <p>
            SnippetVault elevates how teams capture and share solutions. From tiny utilities to
            production-ready patterns, SnippetVault turns tribal knowledge into repeatable building blocks.
          </p>
        </Col>
        <Col md={5}>
          <Card>
            <Card.Body>
              <Card.Title>What we stand for</Card.Title>
              <ul className="mb-0">
                <li>Clarity over complexity</li>
                <li>Reusable patterns over reinvented wheels</li>
                <li>Team knowledge over silos</li>
                <li>Security and privacy by design</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row className="mt-4">
        <Col md={4}>
          <Card><Card.Body><Card.Title>Developer-first</Card.Title><Card.Text>Fast, searchable, and friendly. Everything is optimized for flow.</Card.Text></Card.Body></Card>
        </Col>
        <Col md={4}>
          <Card><Card.Body><Card.Title>Team-ready</Card.Title><Card.Text>Standardize snippets with tags, owners, and versions to stay aligned.</Card.Text></Card.Body></Card>
        </Col>
        <Col md={4}>
          <Card><Card.Body><Card.Title>Future-proof</Card.Title><Card.Text>Easily evolve patterns; keep history without losing context.</Card.Text></Card.Body></Card>
        </Col>
      </Row>
    </Container>
  </div>
);

export const Features = () => (
  <div className="page-container">
    <Container className="py-5">
      <h1 className="display-5 mb-4 text-center">Features that scale with you</h1>
      <Row>
        <Col md={4} className="mb-4"><Card className="h-100"><Card.Body><Card.Title>Smart Search</Card.Title><Card.Text>Find snippets instantly with tags, language filters, and full-text search.</Card.Text></Card.Body></Card></Col>
        <Col md={4} className="mb-4"><Card className="h-100"><Card.Body><Card.Title>Versioning</Card.Title><Card.Text>Track changes and keep history to maintain reliable patterns over time.</Card.Text></Card.Body></Card></Col>
        <Col md={4} className="mb-4"><Card className="h-100"><Card.Body><Card.Title>Team Spaces</Card.Title><Card.Text>Organize snippets by team or project with permissions and ownership.</Card.Text></Card.Body></Card></Col>
        <Col md={4} className="mb-4"><Card className="h-100"><Card.Body><Card.Title>Dark Mode</Card.Title><Card.Text>Comfortable viewing in any environment with instant theme toggling.</Card.Text></Card.Body></Card></Col>
        <Col md={4} className="mb-4"><Card className="h-100"><Card.Body><Card.Title>Share & Embed</Card.Title><Card.Text>Share public examples or embed snippets in docs and wikis.</Card.Text></Card.Body></Card></Col>
        <Col md={4} className="mb-4"><Card className="h-100"><Card.Body><Card.Title>Security</Card.Title><Card.Text>Role-based access and best practices to keep your code safe.</Card.Text></Card.Body></Card></Col>
      </Row>
      <div className="text-center mt-3">
        <Button variant="primary" size="lg" href="/contact">Get in touch</Button>
      </div>
    </Container>
  </div>
);

export const Contact = () => (
  <div className="page-container">
    <Container className="py-5">
      <Row className="mb-4">
        <Col md={7}>
          <h1 className="display-5 mb-3">Contact SnippetVault</h1>
          <p className="lead">We’d love to hear from you. Let’s make developer workflows smoother together.</p>
          <div className="footer-social mt-3">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /> Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter/X"><FaXTwitter /> Twitter/X</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /> LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /> GitHub</a>
          </div>
        </Col>
        <Col md={5}>
          <Card>
            <Card.Body>
              <Card.Title>Message us</Card.Title>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" className="form-control" id="name" />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea className="form-control" id="message" rows="4"></textarea>
                </div>
                <Button variant="primary" type="submit">Send</Button>
              </form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </div>
);

const careerRoles = [
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    location: "Remote (US/EU)",
    type: "Full-Time",
    summary: "Build delightful, performant user interfaces for developer workflows. You'll collaborate with designers and backend engineers to create intuitive experiences that help developers organize and reuse code snippets efficiently.",
    responsibilities: [
      "Design and implement responsive React components following accessibility standards (WCAG 2.1 AA)",
      "Collaborate with Product and Design to translate wireframes into polished, production-ready features",
      "Optimize front-end performance (Core Web Vitals) and bundle size",
      "Write comprehensive unit and integration tests using Jest and React Testing Library",
      "Participate in code reviews and contribute to design system evolution",
      "Debug cross-browser issues and ensure consistent experience across devices"
    ],
    qualifications: {
      required: [
        "3+ years professional experience with React and modern JavaScript (ES6+)",
        "Strong grasp of TypeScript, state management (Redux/Context), and React hooks",
        "Portfolio demonstrating responsive, accessible UI work",
        "Experience with RESTful APIs and asynchronous programming"
      ],
      preferred: [
        "BS in Computer Science or equivalent experience",
        "Familiarity with Next.js, GraphQL, or micro-frontend architectures",
        "Contributions to open-source projects or technical writing experience"
      ]
    },
    workplace: [
      "Fully remote with flexible hours (core overlap 10am-3pm PT)",
      "Asynchronous-first communication; team syncs 2x/week",
      "Expect ~5-10 hours/week of pairing and collaboration sessions",
      "Annual team offsites (optional attendance)"
    ],
    benefits: [
      "Competitive salary ($120k-$160k) with equity options",
      "Comprehensive health, dental, and vision insurance",
      "401(k) matching up to 4%",
      "Unlimited PTO with a 2-week minimum",
      "$2,000 annual learning & development budget",
      "Home office stipend ($1,500 first year, $500/year thereafter)"
    ],
    application: "To apply, submit your résumé, a link to your portfolio or GitHub profile, and a brief cover letter (max 1 page) explaining your interest in SnippetVault to careers@snippetvault.com with subject line 'Frontend Engineer Application'.",
    prep: [
      "BS in CS or equivalent experience; strong portfolio of React projects.",
      "Expertise in JavaScript/TypeScript, React, state management, and testing.",
      "Solid grasp of accessibility (WCAG), performance, and responsive design."
    ],
    questions: [
      "How do you structure large React apps for scalability?",
      "Explain reconciliation and how keys affect rendering.",
      "How do you measure and improve web performance (Core Web Vitals)?",
      "Discuss accessibility strategies for complex components."
    ]
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    location: "Hybrid (Austin, TX)",
    type: "Full-Time",
    summary: "Design reliable, scalable APIs and services that power SnippetVault's core functionality. You'll build systems for snippet storage, search, versioning, and team collaboration while ensuring security and performance at scale.",
    responsibilities: [
      "Design and implement RESTful and GraphQL APIs with authentication/authorization",
      "Build robust data models for versioned snippets, tags, and team permissions",
      "Optimize database queries and implement caching strategies (Redis)",
      "Integrate third-party services (auth providers, search engines, analytics)",
      "Write comprehensive API documentation and maintain service health dashboards",
      "Participate in on-call rotation for production incident response"
    ],
    qualifications: {
      required: [
        "4+ years building production backend services in Node.js, Python, or Go",
        "Strong knowledge of SQL (PostgreSQL preferred) and database design",
        "Experience with authentication patterns (OAuth2, JWT) and API security",
        "Proficiency with Git, CI/CD pipelines, and containerization (Docker)"
      ],
      preferred: [
        "BS/MS in Computer Science or related field",
        "Experience with Elasticsearch or similar search/indexing technologies",
        "Familiarity with event-driven architectures and message queues (RabbitMQ, Kafka)",
        "Understanding of observability tools (DataDog, New Relic, Sentry)"
      ]
    },
    workplace: [
      "Hybrid: 2 days/week in Austin office (Tuesday/Thursday)",
      "Core hours 10am-4pm CT for team collaboration",
      "Quarterly on-call rotation (compensated, low-frequency alerts)",
      "Flexible start/end times to accommodate personal schedules"
    ],
    benefits: [
      "Competitive salary ($130k-$170k) with performance bonuses",
      "Comprehensive health, dental, vision, and mental health coverage",
      "401(k) matching up to 5%",
      "4 weeks PTO + 10 company holidays",
      "$2,500 annual professional development budget",
      "Commuter benefits and catered lunches (office days)"
    ],
    application: "Please submit your résumé, a link to your GitHub or technical portfolio, and a writing sample (technical blog post, architecture doc, or README) to careers@snippetvault.com with subject line 'Backend Engineer - Austin'.",
    prep: [
      "BS/MS in CS or equivalent; experience with Node.js or Python services.",
      "Knowledge of REST, GraphQL, authentication, and observability.",
      "Experience with SQL/NoSQL, caching, and message queues."
    ],
    questions: [
      "Walk through designing a rate-limited, authenticated API.",
      "How do you model versioned entities in a relational DB?",
      "Tradeoffs between eventual vs strong consistency in real systems.",
      "How do you approach monitoring and alerting for microservices?"
    ]
  },
  {
    id: "devops-platform",
    title: "DevOps / Platform Engineer",
    location: "Remote",
    type: "Full-Time",
    summary: "Own the infrastructure, CI/CD pipelines, and reliability that power SnippetVault. You'll build automation that enables engineers to ship confidently while maintaining security, observability, and cost efficiency.",
    responsibilities: [
      "Design and maintain Kubernetes clusters and infrastructure-as-code (Terraform/Pulumi)",
      "Build CI/CD pipelines for automated testing, security scanning, and deployments",
      "Implement monitoring, logging, and alerting (Prometheus, Grafana, ELK stack)",
      "Manage secrets, access controls (Vault, AWS IAM), and compliance audits",
      "Optimize cloud costs and resource utilization across AWS/GCP",
      "Lead incident response and conduct blameless postmortems"
    ],
    qualifications: {
      required: [
        "4+ years in DevOps, SRE, or Platform Engineering roles",
        "Strong experience with Kubernetes, Docker, and container orchestration",
        "Proficiency in at least one IaC tool (Terraform, CloudFormation, Pulumi)",
        "Hands-on experience with CI/CD tools (GitHub Actions, GitLab CI, Jenkins)"
      ],
      preferred: [
        "BS in Computer Science, Systems Engineering, or equivalent",
        "Certifications: CKA (Certified Kubernetes Administrator) or AWS Solutions Architect",
        "Experience with service mesh (Istio, Linkerd) or serverless architectures",
        "Scripting proficiency in Python, Bash, or Go"
      ]
    },
    workplace: [
      "Fully remote, US-based (West Coast timezone preferred)",
      "Participation in rotating on-call schedule (1 week/month, compensated)",
      "Flexible hours with availability during US business hours for incidents",
      "Quarterly in-person team gatherings (travel covered)"
    ],
    benefits: [
      "Competitive salary ($140k-$180k) with equity",
      "Platinum-tier health insurance (employer-paid premiums)",
      "401(k) matching up to 6%",
      "Unlimited PTO with mandatory 3-week minimum",
      "$3,000 annual budget for certifications, courses, and conferences",
      "$2,000 home office setup + $100/month internet stipend"
    ],
    application: "Submit your résumé, a link to public infrastructure code (GitHub/GitLab), and 2 professional references to careers@snippetvault.com with subject line 'DevOps/Platform Engineer Application'. Include a brief description of your most complex infrastructure project.",
    prep: [
      "Experience with Docker, Kubernetes, IaC (Terraform), and cloud (AWS/Azure/GCP).",
      "Strong CI/CD pipelines, artifact management, and deployment strategies.",
      "Observability stack (logs, metrics, traces) and incident response."
    ],
    questions: [
      "Design a blue/green deployment strategy for a multi-service app.",
      "How do you secure secrets across environments?",
      "What signals do you track to assess system health?",
      "Explain cost-optimization strategies in cloud environments."
    ]
  },
  {
    id: "product-designer",
    title: "Product Designer",
    location: "Remote (Americas)",
    type: "Full-Time",
    summary: "Craft intuitive, delightful experiences for developers and engineering teams. You'll own end-to-end design from research through implementation, collaborating closely with product and engineering to balance user needs with technical constraints.",
    responsibilities: [
      "Conduct user research (interviews, surveys, usability tests) to inform design decisions",
      "Create wireframes, prototypes, and high-fidelity mockups in Figma",
      "Maintain and evolve the SnippetVault design system (components, patterns, guidelines)",
      "Collaborate with engineers to ensure pixel-perfect implementation and accessibility",
      "Define and track UX metrics (task completion, time-on-task, satisfaction)",
      "Present design rationale and iterate based on stakeholder feedback"
    ],
    qualifications: {
      required: [
        "3+ years designing B2B SaaS or developer tools",
        "Portfolio demonstrating end-to-end product design (research → shipped features)",
        "Expertise in Figma and design systems; strong understanding of accessibility (WCAG)",
        "Experience collaborating with engineering on implementation and handoff"
      ],
      preferred: [
        "Degree in HCI, Interaction Design, or related field",
        "Proficiency with prototyping tools (Framer, ProtoPie) or basic HTML/CSS",
        "Experience designing for dark mode, responsive layouts, and keyboard navigation",
        "Familiarity with front-end frameworks (React) and design tokens"
      ]
    },
    workplace: [
      "Fully remote within Americas timezones (ET to PT)",
      "Core collaboration hours 11am-2pm PT",
      "Weekly design critiques and bi-weekly user research sessions",
      "Annual design team retreat (location TBD)"
    ],
    benefits: [
      "Competitive salary ($110k-$145k) with equity options",
      "Comprehensive health, dental, vision, and mental wellness coverage",
      "401(k) matching up to 4%",
      "4 weeks PTO + 12 company holidays",
      "$2,000 annual learning budget (conferences, courses, design tools)",
      "$1,500 home office stipend + software subscriptions (Adobe CC, Sketch, etc.)"
    ],
    application: "Apply by submitting your résumé, portfolio link (password-protected if needed), and a one-page cover letter describing a recent design challenge and how you approached it. Send to careers@snippetvault.com with subject line 'Product Designer Application'.",
    prep: [
      "Portfolio demonstrating user research, prototyping, and shipped products.",
      "Fluency in design systems, accessibility, and handoff to engineering.",
      "Comfort with tools like Figma and usability testing."
    ],
    questions: [
      "Describe your approach to building a design system.",
      "How do you ensure accessibility from wireframe to implementation?",
      "Tell us about a time you balanced user needs with technical constraints.",
      "How do you measure design success after release?"
    ]
  }
];

export const Careers = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <div className="page-container">
      <Container className="py-5">
        <Row className="mb-4">
          <Col md={8}>
            <h1 className="display-5 mb-3">Careers at SnippetVault</h1>
            <p className="lead">
              Join us in building tools that help developers move faster with confidence.
              We value diversity, curiosity, and craft. Explore our open roles below.
            </p>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Body className="d-flex align-items-center gap-2">
                <FaBriefcase size={24} />
                <div>
                  <div className="fw-bold">{careerRoles.length} Open Positions</div>
                  <small className="text-muted">Engineering, Platform, Design</small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          {careerRoles.map((role) => (
            <Col md={12} className="mb-4" key={role.id}>
              <Card className="h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <Card.Title className="mb-2">{role.title}</Card.Title>
                      <div className="d-flex gap-2 flex-wrap">
                        <Badge bg="secondary"><FaLocationDot size={12} /> {role.location}</Badge>
                        <Badge bg="info"><FaClock size={12} /> {role.type}</Badge>
                      </div>
                    </div>
                    <Button variant="primary" onClick={() => toggle(role.id)}>
                      {openId === role.id ? "Hide Details" : "View Full Posting"}
                    </Button>
                  </div>
                  <Card.Text className="mt-2">{role.summary}</Card.Text>

                  <Collapse in={openId === role.id}>
                    <div className="mt-4">
                      <h5 className="mb-3">Key Responsibilities</h5>
                      <ListGroup variant="flush" className="mb-4">
                        {role.responsibilities.map((item, idx) => (
                          <ListGroup.Item key={idx}>• {item}</ListGroup.Item>
                        ))}
                      </ListGroup>

                      <h5 className="mb-3">Qualifications</h5>
                      <h6 className="mb-2">Required</h6>
                      <ListGroup variant="flush" className="mb-3">
                        {role.qualifications.required.map((item, idx) => (
                          <ListGroup.Item key={idx}>• {item}</ListGroup.Item>
                        ))}
                      </ListGroup>
                      <h6 className="mb-2">Preferred</h6>
                      <ListGroup variant="flush" className="mb-4">
                        {role.qualifications.preferred.map((item, idx) => (
                          <ListGroup.Item key={idx}>• {item}</ListGroup.Item>
                        ))}
                      </ListGroup>

                      <h5 className="mb-3">Workplace Expectations</h5>
                      <ListGroup variant="flush" className="mb-4">
                        {role.workplace.map((item, idx) => (
                          <ListGroup.Item key={idx}>• {item}</ListGroup.Item>
                        ))}
                      </ListGroup>

                      <h5 className="mb-3">Benefits & Perks</h5>
                      <ListGroup variant="flush" className="mb-4">
                        {role.benefits.map((item, idx) => (
                          <ListGroup.Item key={idx}>✓ {item}</ListGroup.Item>
                        ))}
                      </ListGroup>

                      <h5 className="mb-3">Interview Preparation</h5>
                      <h6 className="mb-2">Ideal Background</h6>
                      <ListGroup variant="flush" className="mb-3">
                        {role.prep.map((item, idx) => (
                          <ListGroup.Item key={idx}>• {item}</ListGroup.Item>
                        ))}
                      </ListGroup>
                      <h6 className="mb-2">Sample Interview Questions</h6>
                      <ListGroup variant="flush" className="mb-4">
                        {role.questions.map((q, idx) => (
                          <ListGroup.Item key={idx}>? {q}</ListGroup.Item>
                        ))}
                      </ListGroup>

                      <Card bg="light" className="mb-3">
                        <Card.Body>
                          <h6 className="mb-2">How to Apply</h6>
                          <p className="mb-0 small">{role.application}</p>
                        </Card.Body>
                      </Card>

                      <div className="d-flex gap-2">
                        <Button variant="success" size="sm" href={`mailto:careers@snippetvault.com?subject=${encodeURIComponent(role.title + ' Application')}`}>
                          Apply via Email
                        </Button>
                        <Button variant="outline-secondary" size="sm" onClick={() => toggle(role.id)}>
                          Close
                        </Button>
                      </div>
                    </div>
                  </Collapse>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-4">
          <Col className="text-center">
            <Card bg="light">
              <Card.Body>
                <p className="mb-2 fw-bold">Don't see a perfect fit?</p>
                <p className="mb-0 small text-muted">
                  We value diverse backgrounds and perspectives. If you're passionate about developer tools
                  but don't match a specific role, reach out at careers@snippetvault.com with your résumé
                  and a note about what excites you.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};