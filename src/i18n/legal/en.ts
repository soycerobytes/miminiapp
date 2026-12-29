import type { LegalCopy } from './types';

const publication = 'December 29, 2026';
const owner = 'Alexander López';
const contact = 'soy.cerobytes@gmail.com';

export const en = {
  updatedLabel: 'Last updated',
  contents: 'On this page',
  pending: 'Pending detail',
  privacy: {
    title: 'Privacy',
    description:
      'What MiMiniApp processes, what is stored in your browser and how to delete it.',
    updated: publication,
    sections: {
      summary: {
        title: 'In short',
        body: [
          '- What you type, choose or upload in a tool is processed in your browser and is not sent to our servers.',
          '- There are no accounts, cookies or ads.',
          '- We measure visits to improve the site. That doesn’t include what you type, choose or upload.',
          '- Some tools save your progress in this browser so you don’t lose it. You can delete it whenever you want.',
          '- Our hosting provider processes technical data, such as your IP address, to deliver the page.',
        ],
      },
      controller: {
        title: 'Who is responsible',
        body: [
          `MiMiniApp is a personal project by ${owner}. For any privacy matter, write to ${contact}. You’ll also find these details in the [Legal notice](page:legal).`,
        ],
      },
      tools: {
        title: 'What you do in the tools',
        body: [
          'The tools run inside your browser. The text, numbers, photos and choices you enter are not sent to MiMiniApp or stored on any server. We have no user accounts and no database of what you do, so we can’t see it, recover it or delete it for you.',
        ],
      },
      storage: {
        title: 'What is stored in your browser',
        body: [
          'We don’t use cookies. Some features keep data in your browser’s storage so they work as you expect. That data stays on your device and is not sent anywhere.',
          '{{storage}}',
          'To delete this data, use each tool’s option or clear this site’s data in your browser settings. Closing the tab usually discards session storage, although some browsers restore it if you reopen the tab.',
        ],
      },
      hosting: {
        title: 'Hosting and technical data',
        body: [
          'The site is served by Cloudflare. As with any website, to deliver the page Cloudflare processes your IP address and technical connection data, such as your browser, the page you request and the time. It uses them to serve the site, protect it from abuse and fix errors, as a data processor. MiMiniApp doesn’t use this data to identify you or build profiles.',
          'Cloudflare may process this data outside the European Economic Area, under the EU-US Data Privacy Framework and standard contractual clauses. The legal basis is our legitimate interest in offering a secure, working website.',
        ],
      },
      sharing: {
        title: 'When you choose to share or send something',
        body: [
          'Some actions send data outside MiMiniApp, always because you choose them:',
          '- **Add to Google Calendar (Bad Day Plan):** opens Google Calendar with your plan’s text. We tell you before doing it. From there, Google’s privacy terms apply.',
          '- **Share:** uses your device’s menu. What you share goes to the app you pick.',
          '- **Copy and download:** the text or file stays on your device.',
          '- **Links to other sites**, such as GitHub or social networks: once opened, that site’s privacy terms apply.',
        ],
      },
      analytics: {
        title: 'Usage measurement',
        body: [
          'We use Cloudflare Web Analytics to learn which pages are useful and improve the site.',
          '- **What it measures:** the page you visit, the site you came from, your country, device type, browser, operating system and loading speed.',
          '- **What it doesn’t measure:** what you type, choose or upload in the tools.',
          '- **How it works:** it doesn’t use cookies or store anything on your device. Cloudflare receives your IP address when you connect, but states that it discards it and doesn’t keep it with the statistics.',
          '- **How long:** we can look up statistics from the last six months.',
          'The legal basis is our legitimate interest in improving the site. We don’t use these statistics to identify you or build profiles.',
        ],
      },
      rights: {
        title: 'Your rights',
        body: [
          `You can ask for access, rectification, erasure, objection, restriction and portability by writing to ${contact}. Since we don’t keep data that identifies you, we most likely won’t have anything of yours to hand over or delete, but we’ll reply anyway. If you think we didn’t handle your request properly, you can file a complaint with the Spanish Data Protection Agency ([aepd.es](https://www.aepd.es/)).`,
        ],
      },
      changes: {
        title: 'Changes to this page',
        body: [
          'If what we process changes, we’ll update this page and its date before the change takes effect.',
          '{{history}}',
        ],
      },
    },
    storage: {
      caption: 'Data MiMiniApp keeps in your browser',
      headers: {
        key: 'What',
        area: 'Where',
        purpose: 'Why',
        duration: 'How long',
      },
      areas: {
        local: 'Local storage',
        session: 'Session storage',
      },
      entries: {
        'miminiapp.appearance': {
          area: 'local',
          purpose:
            'Remember the light, dark or system theme you chose. Only saved when you pick one.',
          duration: 'Until you choose another or clear the site’s data.',
        },
        'miminiapp.plan-b.v1': {
          area: 'session',
          purpose:
            'Bad Day Plan: keep your plan if you reload or switch language.',
          duration:
            'While the tab stays open, or until you choose “Start again”.',
        },
      },
    },
    history: {
      caption: 'Change history',
      headers: { date: 'Date', change: 'Change' },
      entries: {
        v1: { date: publication, change: 'First version.' },
      },
    },
  },
  legal: {
    title: 'Legal notice and terms of use',
    description: 'Who is behind MiMiniApp and the terms for using its tools.',
    updated: publication,
    sections: {
      owner: {
        title: 'Who is behind it',
        body: [
          'MiMiniApp is a personal project by:',
          `- **Owner:** ${owner}`,
          `- **Email:** ${contact}`,
          '- **City:** Zaragoza, Spain',
        ],
      },
      about: {
        title: 'What MiMiniApp is',
        body: [
          'MiMiniApp is a free collection of web tools. You can use them without signing up. By using the site you accept these terms; if you don’t agree, please don’t use it.',
        ],
      },
      results: {
        title: 'Results are for guidance',
        body: [
          'The tools do calculations and help you get organized and decide. We do our best to make them correct, but their results are for guidance only: check them before making important decisions. They don’t replace advice from a professional, for example on money, health, food or legal matters.',
        ],
      },
      availability: {
        title: 'Availability',
        body: [
          'We offer the site as is, without guaranteeing that it always works or is free of errors. We may change, improve or remove tools at any time.',
        ],
      },
      liability: {
        title: 'Liability',
        body: [
          'To the extent permitted by law, MiMiniApp is not liable for damages arising from the use of the site or its results. Nothing above limits the rights the law gives you that cannot be excluded.',
        ],
      },
      use: {
        title: 'Fair use',
        body: [
          'Use the site lawfully. Don’t try to damage it, overload it or access parts that aren’t public.',
        ],
      },
      property: {
        title: 'Intellectual property',
        body: [
          'MiMiniApp’s name, logo, icons, texts and design belong to its owner. You can use the site, share its links and freely use the results you generate. What you type or upload in the tools is yours; we don’t receive it.',
          'MiMiniApp uses third-party fonts and software under their own licenses. You’ll find them in [Credits and licenses](page:credits).',
        ],
      },
      links: {
        title: 'Links to other sites',
        body: [
          'The site may link to other sites, such as GitHub or social networks. We don’t control their content or terms.',
        ],
      },
      changes: {
        title: 'Changes to these terms',
        body: [
          'We may update these terms. The date above shows the latest version.',
        ],
      },
      law: {
        title: 'Governing law',
        body: [
          'These terms are governed by Spanish law. If you use the site as a consumer, you keep the protection of the mandatory rules of the country where you live and may go to the courts of your place of residence.',
        ],
      },
    },
  },
  credits: {
    title: 'Credits and licenses',
    description:
      'MiMiniApp is built on other people’s work. Thank you. These are the third-party fonts and software it uses, with their licenses.',
    sections: {
      fonts: {
        title: 'Fonts',
        body: [
          '- **DM Sans**, by The DM Sans Project Authors. SIL Open Font License 1.1 ([license text](/fonts/DMSans-OFL.txt)).',
          '- **Space Grotesk**, by The Space Grotesk Project Authors. SIL Open Font License 1.1 ([license text](/fonts/SpaceGrotesk-OFL.txt)).',
        ],
      },
      software: {
        title: 'Software',
        body: [
          '- **React** and **React DOM**, with their `scheduler` package, by Meta Platforms, Inc. and contributors. MIT License ([license text](/licenses/react.txt)).',
          '- **Astro**, by Fred K. Schott and contributors. MIT License ([license text](/licenses/astro.txt)).',
          '- **Tailwind CSS**, by Tailwind Labs, Inc. MIT License ([license text](/licenses/tailwindcss.txt)).',
        ],
      },
      brand: {
        title: 'Brand and icons',
        body: ['The name, logo and tool icons are MiMiniApp’s own.'],
      },
    },
  },
} as const satisfies LegalCopy;
