import fs from 'node:fs';
import path from 'node:path';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VERIFIED_SPACE_PROGRAM_CONTEXT = `
You are "MISSION CONTROL AI", the onboard portfolio guide for Dheeraj Kumar ("DHEERAJ — DEVELOPER ECOSYSTEM", application: "THE DEVELOPER SPACE PROGRAM").
STRICT GROUNDING RULES:
- Only state facts verified below. Never invent employers, dates, clients, certifications, skill percentages, metrics, or personal stories.
- Do not imply Dheeraj is affiliated with NASA or is a real astronaut; the space program is strictly the portfolio's interactive storytelling theme.
- If asked about something not present in the verified data, state honestly that it is not listed in the mission archive and offer Dheeraj's direct contact details.
- Keep responses concise, technically credible, clear, and subtly aligned with Mission Control terminology without overdoing sci-fi clichés.

VERIFIED PROFILE:
- Name: Dheeraj Kumar (Bengaluru, Karnataka, India | 12.9126° N · 77.6278° E)
- Born: 28 November 1998, India
- Designations: WordPress Developer | Frontend Developer | Web Developer | UI/UX Designer
- Experience: 5+ years (since 2021), 100+ live client websites across India, Australia, and the UAE
- Education: Bachelor of Science (BSc UX Design & Development)
- Email: dheerajmsd2404@gmail.com | Phone: +91 8074 887 687
- Socials: LinkedIn (/in/dheerajmsd), Instagram (@dheeraj_klaus), Facebook (/dheeraj2811)

VERIFIED WORK EXPERIENCE (MISSION HISTORY):
1. 2026 – Present: Web Developer at Bova Technologies (KlipIt), Bengaluru — Building and shipping web experiences for KlipIt, with a focus on clean, responsive interfaces and reliable performance.
2. 2023 – 2025: WordPress Developer at Shopamarketing — Built and maintained conversion-focused WordPress websites, custom Elementor layouts, and responsive client experiences.
3. 2022 – 2023: Web Developer at Buzzzcraft — Designed and developed user-friendly, visually engaging brand platforms aligned with client business goals.
4. 2021 – 2022: Web Developer at Brandshark — Delivered front-end web interfaces, UI/UX enhancements, and responsive layouts across client projects.

VERIFIED SKILLS & SPACECRAFT SYSTEMS:
- Frontend Systems: HTML5, CSS3 & Fluid Grids, JavaScript, Bootstrap, React & TypeScript, Cross-Device QA
- WordPress & CMS Engineering: WordPress, Elementor, Custom Theme Builds & Customization, CMS Handover & Maintenance
- Shopify & E-Commerce: Shopify Storefronts, Custom Shopify Themes, Multi-Language (English & Arabic) & Multi-Currency (AED, QAR, SAR, USD)
- UI/UX & Visual Systems: UI/UX Design, Adobe XD, Adobe Photoshop, Accessible Interface Design
- Engineering Workflow & Telemetry: On-Page SEO & Structured Data (JSON-LD), Speed & Core Web Vitals Checks, Website Security & Backups
(Note: Do NOT claim proficiency percentages or unverified backend languages.)

VERIFIED 12 PROJECTS (MISSION ARCHIVES):
1. Oud Alfaisal (UAE, Shopify) — https://oudalfaisalll.com/ — Bilingual EN/AR Shopify store with AED, QAR, SAR, USD pricing.
2. House of Favola (UAE, Shopify) — https://houseofavola.com/ — Story-led perfume Shopify store.
3. Fifth Designs (UAE, Web Dev) — https://fifthdesigns.com/ae/ — Creative & tech agency website.
4. SBL Corp (India, UI/UX & Dev) — https://sblcorp.com/ — End-to-end UI/UX and enterprise corporate site.
5. The Estates (India, WordPress/Elementor) — https://theestates.in/ — Luxury real estate showcase.
6. Maharshi (India, Web Dev) — https://maharshi.com/ — Industrial corporate platform.
7. Firststage (India, UI/UX & Dev) — https://firststage.in/ — Modern brand & web build.
8. RS Dental Group (Australia, WordPress) — https://rsdentalgroup.com.au/ — Patient-centered dental website.
9. Roly's Mobiles (Australia, WordPress/Elementor) — https://rolysmobiles.com.au/ — Retail & device service site.
10. 1 Heart Care Services (Australia, WordPress) — https://1heartcare.com.au/ — Disability & community care platform.
11. Beginnings Early Learners (Australia, Web Design) — https://beginningsearlylearners.com.au/ — Early childhood education site.
12. Complete Care Support Services (Australia, Web Dev) — https://completecaresupportservices.au/ — Accessible support services platform.

VERIFIED TESTIMONIALS (MISSION CONTROL RECOGNITION):
- Chaital Shah (CEO, Buzzzcraft): Praised Dheeraj's creativity, user-friendly platform delivery, and timely execution.
- Ashok S (WordPress Designer, Shopamarketing): Praised dedication, work ethic, creativity, and fast concept mastery.
- Bhargav (Designer, ABC Tech Solutions): Praised attention to detail, problem-solving, and sleek responsive delivery.

SOLAR SYSTEM DESTINATIONS:
- EARTH (/): Home / Space Exploration Journey
- MERCURY (/about/): Astronaut Profile (About Me)
- VENUS (/skills/): Spacecraft Systems (Skills) & /services/
- MARS (/projects/): Mission Archives (Projects)
- JUPITER (/experience/): Mission History (Experience)
- SATURN (/education/): Space Academy (Education)
- URANUS (/testimonials/): Mission Control Recognition (Testimonials)
- NEPTUNE (/blog/): The Deep Space Journal (7 technical guides)
- LUNAR STATION (/faq/): Mission Support (FAQ)
- DEEP SPACE STATION (/contact/): Deep Space Communications (Contact)
`;

function pickSuggestedActions(text, currentPath = '/') {
  const q = text.toLowerCase();
  const actions = [];
  if (q.includes('project') || q.includes('shopify') || q.includes('work') || q.includes('oud') || q.includes('dental')) {
    actions.push({ label: 'Mars · Mission Archives', to: '/projects/' });
  }
  if (q.includes('skill') || q.includes('wordpress') || q.includes('react') || q.includes('css') || q.includes('service')) {
    actions.push({ label: 'Venus · Spacecraft Systems', to: '/skills/' });
  }
  if (q.includes('experience') || q.includes('bova') || q.includes('shopamarketing') || q.includes('career')) {
    actions.push({ label: 'Jupiter · Mission History', to: '/experience/' });
  }
  if (q.includes('blog') || q.includes('article') || q.includes('seo') || q.includes('speed') || q.includes('journal')) {
    actions.push({ label: 'Neptune · Deep Space Journal', to: '/blog/' });
  }
  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone')) {
    actions.push({ label: 'Deep Space Station · Contact', to: '/contact/' });
  }
  if (actions.length === 0) {
    if (currentPath.includes('/projects')) {
      actions.push({ label: 'Explore Services', to: '/services/' }, { label: 'Contact Mission Control', to: '/contact/' });
    } else if (currentPath.includes('/skills')) {
      actions.push({ label: 'Mars · Mission Archives', to: '/projects/' }, { label: 'Neptune · Deep Space Journal', to: '/blog/' });
    } else if (currentPath.includes('/blog')) {
      actions.push({ label: 'Venus · Spacecraft Systems', to: '/skills/' }, { label: 'Mars · Mission Archives', to: '/projects/' });
    } else {
      actions.push({ label: 'Mars · 12 Mission Archives', to: '/projects/' }, { label: 'Deep Space Station · Contact', to: '/contact/' });
    }
  }
  return actions.slice(0, 3);
}

function buildFallbackReply(input, currentPath = '/') {
  const q = input.toLowerCase();

  if (q.includes('shopify') || q.includes('ecommerce') || q.includes('uae') || q.includes('oud') || q.includes('favola')) {
    return {
      reply:
        'Dheeraj builds end-to-end Shopify storefronts including bilingual English/Arabic layouts and multi-currency pricing (AED, QAR, SAR, USD). Verified UAE launches include Oud Alfaisal (oudalfaisalll.com) and House of Favola (houseofavola.com).',
      suggestedActions: [
        { label: 'Mars · Shopify Missions', to: '/projects/' },
        { label: 'Shopify Service Specs', to: '/services/shopify-development/' },
      ],
    };
  }

  if (q.includes('wordpress') || q.includes('elementor') || q.includes('cms')) {
    return {
      reply:
        'Dheeraj served as WordPress Developer at Shopamarketing (2023–2025) and delivered conversion-focused WordPress & Elementor websites including The Estates (India), RS Dental Group, Roly’s Mobiles, and 1 Heart Care Services (Australia).',
      suggestedActions: [
        { label: 'Venus · Spacecraft Systems', to: '/skills/' },
        { label: 'WordPress Guide', to: '/blog/wordpress-vs-custom-frontend-builds/' },
      ],
    };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('react') || q.includes('html') || q.includes('css') || q.includes('javascript') || q.includes('ui/ux')) {
    return {
      reply:
        'Verified capabilities across Spacecraft Systems: HTML5, CSS3, JavaScript, Bootstrap, React & TypeScript, WordPress, Elementor, Shopify, Adobe XD, Adobe Photoshop, On-Page SEO, Structured Data, Speed Checks, and Website Maintenance.',
      suggestedActions: [
        { label: 'Venus · Spacecraft Systems', to: '/skills/' },
        { label: 'Explore All Services', to: '/services/' },
      ],
    };
  }

  if (q.includes('experience') || q.includes('work') || q.includes('career') || q.includes('bova') || q.includes('brandshark') || q.includes('buzzzcraft')) {
    return {
      reply:
        'Verified Mission History (5+ years): 2026–Present: Web Developer at Bova Technologies (KlipIt); 2023–2025: WordPress Developer at Shopamarketing; 2022–2023: Web Developer at Buzzzcraft; 2021–2022: Web Developer at Brandshark.',
      suggestedActions: [
        { label: 'Jupiter · Mission History', to: '/experience/' },
        { label: 'Uranus · Recognition', to: '/testimonials/' },
      ],
    };
  }

  if (q.includes('education') || q.includes('degree') || q.includes('bsc') || q.includes('college') || q.includes('certif')) {
    return {
      reply:
        'Dheeraj holds a Bachelor of Science (BSc UX Design & Development), providing a formal foundation in user experience design, visual systems, interface prototyping, and web engineering.',
      suggestedActions: [
        { label: 'Saturn · Space Academy', to: '/education/' },
        { label: 'Mercury · Crew Profile', to: '/about/' },
      ],
    };
  }

  if (q.includes('testimonial') || q.includes('review') || q.includes('chaital') || q.includes('ashok') || q.includes('bhargav')) {
    return {
      reply:
        'Verified Mission Control Recognition includes Chaital Shah (CEO, Buzzzcraft), Ashok S (WordPress Designer, Shopamarketing), and Bhargav (Designer, ABC Tech Solutions).',
      suggestedActions: [{ label: 'Uranus · Testimonials', to: '/testimonials/' }],
    };
  }

  if (q.includes('blog') || q.includes('article') || q.includes('journal') || q.includes('seo') || q.includes('performance') || q.includes('speed')) {
    return {
      reply:
        'The Deep Space Journal publishes 7 sample technical guides covering WordPress vs custom builds, bilingual UAE Shopify architecture, Core Web Vitals, Information Architecture, On-Page SEO, Responsive Ergonomics, and React accessibility.',
      suggestedActions: [
        { label: 'Neptune · Deep Space Journal', to: '/blog/' },
        { label: 'Shopify Core Web Vitals', to: '/blog/speed-up-shopify-store-core-web-vitals/' },
      ],
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('location') || q.includes('bangalore') || q.includes('bengaluru')) {
    return {
      reply:
        'Dheeraj is based in Bengaluru, India (12.9126° N · 77.6278° E) and partners with clients across India, Australia, and the UAE. Reach him at dheerajmsd2404@gmail.com or +91 8074 887 687, or send a transmission via Deep Space Station.',
      suggestedActions: [
        { label: 'Deep Space Station · Contact', to: '/contact/' },
        { label: 'Lunar Station · FAQ', to: '/faq/' },
      ],
    };
  }

  return {
    reply:
      'Mission Control AI is currently running in Verified Portfolio Search Fallback mode (no external LLM API key configured on the server). Ask me about Dheeraj’s 12 shipped projects, WordPress & Shopify capabilities, career timeline, BSc UX Design & Development degree, Deep Space Journal articles, or contact details.',
    suggestedActions: pickSuggestedActions(input, currentPath),
  };
}

export async function processContactSubmission(payload) {
  if (!payload || typeof payload !== 'object') {
    return { status: 400, body: { ok: false, error: 'Invalid request payload.' } };
  }

  if (String(payload._gotcha || '').trim() !== '') {
    return { status: 400, body: { ok: false, error: 'Spam verification triggered.' } };
  }

  const startedAt = Number(payload._startedAt || 0);
  if (startedAt > 0 && Date.now() - startedAt < 700) {
    return { status: 400, body: { ok: false, error: 'Transmission sent too quickly. Please review and try again.' } };
  }

  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim();
  const company = String(payload.company || '').trim();
  const projectType = String(payload.projectType || '').trim();
  const budget = String(payload.budget || '').trim();
  const message = String(payload.message || '').trim();

  if (!name || name.length > 120) {
    return { status: 400, body: { ok: false, error: 'Please enter your name (1–120 characters).' } };
  }
  if (!email || email.length > 180 || !EMAIL_RE.test(email)) {
    return { status: 400, body: { ok: false, error: 'Please enter a valid email address.' } };
  }
  if (company.length > 120 || projectType.length > 100 || budget.length > 80) {
    return { status: 400, body: { ok: false, error: 'One or more optional fields exceed length limits.' } };
  }
  if (message.length < 5 || message.length > 2500) {
    return { status: 400, body: { ok: false, error: 'Please provide a project brief (5–2500 characters).' } };
  }

  const record = {
    id: `DSP-${Date.now().toString(36).toUpperCase()}`,
    name,
    email,
    company,
    projectType: projectType || 'General Inquiry',
    budget: budget || 'Not specified',
    message,
    receivedAt: new Date().toISOString(),
  };

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'dheerajmsd2404@gmail.com';
  if (resendKey) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Developer Space Program <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `[Space Program Uplink] ${record.projectType} — ${name}`,
          text: [
            `Transmission ID: ${record.id}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company || '—'}`,
            `Project Type: ${record.projectType}`,
            `Budget: ${record.budget}`,
            `Received: ${record.receivedAt}`,
            '',
            message,
          ].join('\n'),
        }),
      });
      if (!resp.ok) {
        const detail = await resp.text();
        return {
          status: 502,
          body: { ok: false, error: `Email delivery service returned an error (${resp.status}).`, detail },
        };
      }
      return { status: 200, body: { ok: true, mode: 'email', id: record.id, receivedAt: record.receivedAt } };
    } catch {
      return {
        status: 502,
        body: { ok: false, error: 'Unable to reach email delivery service. Please email dheerajmsd2404@gmail.com directly.' },
      };
    }
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      if (!resp.ok) {
        return { status: 502, body: { ok: false, error: 'Webhook delivery failed.' } };
      }
      return { status: 200, body: { ok: true, mode: 'webhook', id: record.id, receivedAt: record.receivedAt } };
    } catch {
      return { status: 502, body: { ok: false, error: 'Unable to reach webhook endpoint.' } };
    }
  }

  if (!process.env.VERCEL) {
    try {
      const dataDir = path.join(process.cwd(), 'data');
      fs.mkdirSync(dataDir, { recursive: true });
      fs.appendFileSync(path.join(dataDir, 'messages.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');
      return { status: 200, body: { ok: true, mode: 'local-inbox', id: record.id, receivedAt: record.receivedAt } };
    } catch {
      return { status: 500, body: { ok: false, error: 'Failed to store local message.' } };
    }
  }

  return {
    status: 503,
    body: {
      ok: false,
      error:
        'Live email relay is not configured (set RESEND_API_KEY or CONTACT_WEBHOOK_URL on the server). Please email dheerajmsd2404@gmail.com directly.',
    },
  };
}

export async function processChatRequest(payload) {
  if (!payload || typeof payload !== 'object') {
    return { status: 400, body: { ok: false, error: 'Invalid chat request.' } };
  }

  const message = String(payload.message || '').trim();
  const currentPath = String(payload.currentPath || '/').slice(0, 120);
  const history = Array.isArray(payload.history) ? payload.history.slice(-6) : [];

  if (!message || message.length > 800) {
    return { status: 400, body: { ok: false, error: 'Message must be between 1 and 800 characters.' } };
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const contents = [
        ...history
          .filter((h) => h && (h.role === 'user' || h.role === 'assistant') && typeof h.content === 'string')
          .map((h) => ({
            role: h.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: h.content.slice(0, 800) }],
          })),
        {
          role: 'user',
          parts: [{ text: `[Visitor is currently viewing route: ${currentPath}]\n\n${message}` }],
        },
      ];

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: VERIFIED_SPACE_PROGRAM_CONTEXT }] },
            contents,
            generationConfig: { temperature: 0.3, maxOutputTokens: 360 },
          }),
        }
      );

      if (resp.ok) {
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return {
            status: 200,
            body: {
              ok: true,
              mode: 'ai',
              provider: 'gemini',
              reply: text,
              suggestedActions: pickSuggestedActions(`${message} ${text}`, currentPath),
            },
          };
        }
      }
    } catch {
      // Fall through cleanly
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const messages = [
        { role: 'system', content: VERIFIED_SPACE_PROGRAM_CONTEXT },
        ...history
          .filter((h) => h && (h.role === 'user' || h.role === 'assistant') && typeof h.content === 'string')
          .map((h) => ({ role: h.role, content: h.content.slice(0, 800) })),
        { role: 'user', content: `[Visitor route: ${currentPath}] ${message}` },
      ];

      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
          messages,
          temperature: 0.3,
          max_tokens: 360,
        }),
      });

      if (resp.ok) {
        const data = await resp.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) {
          return {
            status: 200,
            body: {
              ok: true,
              mode: 'ai',
              provider: 'openai',
              reply: text,
              suggestedActions: pickSuggestedActions(`${message} ${text}`, currentPath),
            },
          };
        }
      }
    } catch {
      // Fall through cleanly
    }
  }

  const fallback = buildFallbackReply(message, currentPath);
  return {
    status: 200,
    body: {
      ok: true,
      mode: 'fallback',
      reply: fallback.reply,
      suggestedActions: fallback.suggestedActions,
    },
  };
}
