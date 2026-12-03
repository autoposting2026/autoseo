/**
 * ============================================================================
 * VIBEVAULT PRODUCT CATALOG (data/products.js)
 * ============================================================================
 * Edit ONLY this file on GitHub to add, update, or remove products and books.
 *
 * Categories:
 *   "ai-tool"    -> Renders in "Inside the Vault" with a Mint badge
 *   "automation" -> Renders in "Inside the Vault" with an Indigo badge
 *   "book"       -> Renders in the 3D Standing Bookshelf with an Amber accent
 *
 * Cover Images:
 *   Leave `image: ""` to automatically generate a clean 3D cover with CSS,
 *   or add a path like "assets/images/my-cover.webp" to show custom artwork.
 * ============================================================================
 */

export const PRODUCTS = [
  // --------------------------------------------------------------------------
  // AI TOOLS (Hosted directly on vibevaultco.com)
  // --------------------------------------------------------------------------
  {
    id: "autoseo",
    category: "ai-tool",
    badge: "AI Autopilot",
    image: "",
    price: "€1 / day",
    link: "/autoseo/",
    external: false,
    translations: {
      en: {
        title: "AutoSEO",
        description:
          "Writes, optimizes, and publishes SEO articles straight to WordPress—built to get your site found on both Google and ChatGPT without agency retainers.",
        cta: "Open AutoSEO"
      }
    }
  },
  {
    id: "seo-checker",
    category: "ai-tool",
    badge: "Free Tool",
    image: "",
    price: "Free",
    link: "/seo-checker",
    external: false,
    translations: {
      en: {
        title: "SEO Checker",
        description:
          "Spot broken tags, thin metadata, and quick on-page wins in seconds before you hit publish.",
        cta: "Run a Check"
      }
    }
  },
  {
    id: "ai-hub",
    category: "ai-tool",
    badge: "AI Workspace",
    image: "",
    price: "Free",
    link: "/AI",
    external: false,
    translations: {
      en: {
        title: "VibeVault AI Tools",
        description:
          "A growing shelf of small, focused AI helpers built to handle repetitive writing, planning, and research tasks.",
        cta: "Launch Tools"
      }
    }
  },

  // --------------------------------------------------------------------------
  // MAKE.COM AUTOMATIONS (Paste your Make.com blueprint links right here)
  // --------------------------------------------------------------------------
  {
    id: "make-blueprint-starter",
    category: "automation",
    badge: "Make.com",
    image: "",
    price: "Coming Soon",
    link: "#contact",
    external: false,
    translations: {
      en: {
        title: "Custom Make.com Blueprints",
        description:
          "Plug-and-play Make.com scenarios for content publishing, lead routing, and daily ops. Replace this entry with your first live Stripe blueprint link anytime.",
        cta: "Request a Workflow"
      }
    }
  },

  // --------------------------------------------------------------------------
  // DIGITAL BOOKS (Migrated from sites.google.com/view/bestseoandhosting)
  // Double-check that each Stripe URL matches the right book in your Stripe dashboard.
  // --------------------------------------------------------------------------
  {
    id: "book-attraction-market",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "indigo", // "indigo" | "mint" | "amber" | "violet"
    image: "",
    price: "Instant Download", // Replace with exact price e.g. "€19"
    link: "https://buy.stripe.com/8wM3eM8Z5fZPeTCeVs",
    infoLink:
      "https://sites.google.com/view/bestseoandhosting/books-for-online-success/attraction-market",
    external: true,
    translations: {
      en: {
        title: "Attraction Market",
        subtitle: "Pull the right buyers in naturally",
        description:
          "Skip cold pitching and spammy DMs. This guide walks through building content, offers, and positioning that bring ready-to-buy customers straight to your site.",
        cta: "Get the Guide"
      }
    }
  },
  {
    id: "book-side-hustle-stack",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "mint",
    image: "",
    price: "Instant Download", // Replace with exact price e.g. "€19"
    link: "https://buy.stripe.com/fZe8z64IP14V6n65kC",
    infoLink:
      "https://sites.google.com/view/bestseoandhosting/books-for-online-success/side-hustle-stack",
    external: true,
    translations: {
      en: {
        title: "Side Hustle Stack",
        subtitle: "Tools & habits that actually ship",
        description:
          "A realistic playbook for launching a lean online project on evenings and weekends—covering the exact software stack, hosting setup, and time-saving routines.",
        cta: "Get the Guide"
      }
    }
  },
  {
    id: "book-niche-research",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "amber",
    image: "",
    price: "Instant Download", // Replace with exact price e.g. "€19"
    link: "https://buy.stripe.com/4gwcPma39cNDfXG7sN",
    infoLink:
      "https://sites.google.com/view/bestseoandhosting/books-for-online-success/niche-research",
    external: true,
    translations: {
      en: {
        title: "Niche Research",
        subtitle: "Find demand before you build",
        description:
          "Stop guessing what people will pay for. Learn a repeatable, step-by-step way to validate search demand, spot weak competitors, and pick profitable topics.",
        cta: "Get the Guide"
      }
    }
  },
  {
    id: "book-business-startup-kit",
    category: "book",
    badge: "Digital Guide · PDF",
    accent: "violet",
    image: "",
    price: "Instant Download", // Replace with exact price e.g. "€29"
    link: "https://buy.stripe.com/dR67v24IP00R8veeV7",
    infoLink:
      "https://sites.google.com/view/bestseoandhosting/books-for-online-success/business-startup-kit",
    external: true,
    translations: {
      en: {
        title: "Business Startup Kit",
        subtitle: "From rough idea to live storefront",
        description:
          "Everything you need to go from a blank page to a working online business—domains, fast hosting, SEO basics, payment links, and your first launch checklist.",
        cta: "Get the Kit"
      }
    }
  }
];
