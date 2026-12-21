// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "https://dundalia.github.io/CV/cv.pdf";
          },
        },{id: "news-i-obtained-the-msc-in-ai-with-maximum-grade-from-the-university-of-bologna",
          title: 'I obtained the MSc in AI with maximum grade from the University of...',
          description: "",
          section: "News",},{id: "news-our-paper-twolar-a-two-step-llm-augmented-distillation-method-for-passage-reranking-has-been-accepted-at-ecir-2024",
          title: 'Our paper “TWOLAR: a TWO-step LLM-Augmented distillation method for passage Reranking” has been...',
          description: "",
          section: "News",},{id: "news-i-started-my-phd-at-mila-and-polytechnique-montréal-with-sarath-chandar-and-amal-zouaq",
          title: 'I started my PhD at MILA and Polytechnique Montréal with Sarath Chandar and...',
          description: "",
          section: "News",},{id: "news-i-was-selected-to-participate-in-the-y-combinator-ai-startup-school-in-san-francisco",
          title: 'I was selected to participate in the Y Combinator AI Startup School in...',
          description: "",
          section: "News",},{id: "news-our-paper-cadmium-fine-tuning-code-language-models-for-text-driven-sequential-cad-design-is-now-on-arxiv-arxiv-2507-09792",
          title: 'Our paper “CADmium: Fine-Tuning Code Language Models for Text-Driven Sequential CAD Design” is...',
          description: "",
          section: "News",},{id: "news-i-have-been-selected-to-join-arena-7-0-alignment-research-engineer-accelerator-which-will-be-held-at-lisa-london-initiative-for-safe-ai-london-uk-in-january-2026",
          title: 'I have been selected to join ARENA 7.0 (Alignment Research Engineer Accelerator), which...',
          description: "",
          section: "News",},{id: "news-our-paper-cadmium-fine-tuning-code-language-models-for-text-driven-sequential-cad-design-has-been-accepted-at-tmlr",
          title: 'Our paper “CADmium: Fine-Tuning Code Language Models for Text-Driven Sequential CAD Design” has...',
          description: "",
          section: "News",},{id: "news-our-paper-llms-can-t-play-hangman-on-the-necessity-of-a-private-working-memory-for-language-agents-is-now-on-arxiv",
          title: 'Our paper “LLMs Can’t Play Hangman: On the Necessity of a Private Working...',
          description: "",
          section: "News",},{id: "news-our-paper-probabilistic-calibration-is-a-trainable-capability-in-language-models-is-now-on-arxiv",
          title: 'Our paper “Probabilistic Calibration Is a Trainable Capability in Language Models” is now...',
          description: "",
          section: "News",},{id: "news-i-have-been-accepted-to-mats-10-0-in-the-lawzero-stream-where-i-will-do-research-in-berkeley-with-damiano-fornasiere-and-mirko-bronzi",
          title: 'I have been accepted to MATS 10.0 in the LawZero stream, where I...',
          description: "",
          section: "News",},{id: "news-our-paper-llms-can-t-play-hangman-on-the-necessity-of-a-private-working-memory-for-language-agents-has-been-accepted-to-collas-2026-conference-on-lifelong-learning-agents",
          title: 'Our paper “LLMs Can’t Play Hangman: On the Necessity of a Private Working...',
          description: "",
          section: "News",},{id: "news-i-have-been-accepted-to-the-mats-10-1-extension-so-i-will-keep-working-in-the-lawzero-stream-with-damiano-fornasiere-and-mirko-bronzi-until-march-2027",
          title: 'I have been accepted to the MATS 10.1 extension, so I will keep...',
          description: "",
          section: "News",},{id: "news-our-paper-phi-td-distributional-reinforcement-learning-using-characteristic-functions-has-been-accepted-as-a-poster-at-neurips-2026",
          title: 'Our paper “$\phi$TD: Distributional Reinforcement Learning using Characteristic Functions” has been accepted as...',
          description: "",
          section: "News",},{id: "news-our-paper-cross-model-in-context-neurofeedback-reveals-limited-activation-control-in-llms-is-now-on-arxiv",
          title: 'Our paper “Cross-Model In-Context Neurofeedback Reveals (Limited) Activation Control in LLMs” is now...',
          description: "",
          section: "News",},{id: "news-both-our-papers-cross-model-in-context-neurofeedback-reveals-limited-activation-control-in-llms-and-probabilistic-calibration-is-a-trainable-capability-in-language-models-have-been-accepted-at-iclr-2027",
          title: 'Both our papers “Cross-Model In-Context Neurofeedback Reveals (Limited) Activation Control in LLMs” and...',
          description: "",
          section: "News",},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Dundalia", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/davide-baldelli-b55618203", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0006-4336-923X", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=PTOykNQAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/DavideBald42296", "_blank");
        },
      },{
        id: 'social-lesswrong',
        title: 'Lesswrong',
        section: 'Socials',
        handler: () => {
          window.open("https://www.lesswrong.com/users/davide-baldelli", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
