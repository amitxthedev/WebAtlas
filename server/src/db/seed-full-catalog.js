import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'root',
  database: process.env.MYSQL_DATABASE || 'webatlas',
});

const cats = [
  {id:'ai-tools',name:'AI Tools',description:'AI assistants, image generators, and automation tools people are actively looking for.',icon:'Sparkles',color:'bg-primary/15 text-primary',image:'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80'},
  {id:'developer-tools',name:'Developer Tools',description:'Coding, hosting, APIs, and tools developers search for daily.',icon:'Code',color:'bg-secondary/15 text-secondary',image:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80'},
  {id:'design-ui',name:'Design & UI',description:'UI kits, design systems, color, and product design resources.',icon:'PenTool',color:'bg-rose-500/15 text-rose-400',image:'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80'},
  {id:'no-code-builders',name:'No-Code & Builders',description:'Website/app builders and automation tools for non-developers.',icon:'Blocks',color:'bg-amber-500/15 text-amber-400',image:'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'},
  {id:'productivity',name:'Productivity',description:'Planning, focus, docs, and workflow tools.',icon:'CheckCircle',color:'bg-emerald-500/15 text-emerald-400',image:'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80'},
  {id:'learning-courses',name:'Learning & Courses',description:'Free and practical places to learn in-demand skills.',icon:'BookOpen',color:'bg-sky-500/15 text-sky-400',image:'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80'},
  {id:'marketing-seo',name:'Marketing & SEO',description:'SEO, analytics, newsletters, and growth tools.',icon:'TrendingUp',color:'bg-orange-500/15 text-orange-400',image:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'},
  {id:'content-creation',name:'Content Creation',description:'Tools for creators, social content, and distribution.',icon:'Camera',color:'bg-pink-500/15 text-pink-400',image:'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80'},
  {id:'video-audio',name:'Video & Audio',description:'Editing, recording, music, and voice tools.',icon:'Play',color:'bg-violet-500/15 text-violet-400',image:'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80'},
  {id:'writing-notes',name:'Writing & Notes',description:'Writing, note-taking, docs, and knowledge tools.',icon:'FileText',color:'bg-lime-500/15 text-lime-400',image:'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80'},
  {id:'career-jobs',name:'Career & Jobs',description:'Job boards, portfolios, interview prep, and career growth.',icon:'Briefcase',color:'bg-cyan-500/15 text-cyan-400',image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80'},
  {id:'startup-business',name:'Startup & Business',description:'Tools for founders, operations, and business building.',icon:'Rocket',color:'bg-red-500/15 text-red-400',image:'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80'},
  {id:'open-source',name:'Open Source',description:'Open-source projects, repos, and communities.',icon:'Github',color:'bg-slate-500/15 text-slate-300',image:'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=80'},
  {id:'cybersecurity-privacy',name:'Cybersecurity & Privacy',description:'Privacy, security, and safe-browsing resources.',icon:'Shield',color:'bg-teal-500/15 text-teal-400',image:'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'},
  {id:'data-analytics',name:'Data & Analytics',description:'Data analysis, dashboards, and BI tools.',icon:'BarChart3',color:'bg-indigo-500/15 text-indigo-400',image:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'},
  {id:'student-resources',name:'Student Resources',description:'Study, research, scholarships, and student productivity resources.',icon:'GraduationCap',color:'bg-yellow-500/15 text-yellow-400',image:'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80'},
  {id:'communities-forums',name:'Communities & Forums',description:'Active communities where people ask, share, and discover.',icon:'Users',color:'bg-fuchsia-500/15 text-fuchsia-400',image:'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80'},
  {id:'free-assets',name:'Free Assets',description:'Free icons, fonts, images, templates, and media.',icon:'Image',color:'bg-green-500/15 text-green-400',image:'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=1200&q=80'},
  {id:'utilities-converters',name:'Utilities & Converters',description:'Handy web utilities, converters, and quick tools.',icon:'Wrench',color:'bg-stone-500/15 text-stone-300',image:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'},
  {id:'inspiration-discovery',name:'Inspiration & Discovery',description:'Places to discover cool websites, products, and ideas.',icon:'Compass',color:'bg-blue-500/15 text-blue-400',image:'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1200&q=80'}
];
const R=(name,url,category,pricing,description,tags=[])=>({name,url,category,pricing,description,tags});
const resources = [];
resources.push(
  R('ChatGPT','https://chatgpt.com','ai-tools','Freemium','AI assistant for writing, coding, research, and brainstorming.',['ai','chat','assistant']),
  R('Claude','https://claude.ai','ai-tools','Freemium','AI assistant strong at writing, analysis, and coding help.',['ai','chat','writing']),
  R('Perplexity','https://www.perplexity.ai','ai-tools','Freemium','AI answer engine with citations for research.',['ai','search','research']),
  R('Gemini','https://gemini.google.com','ai-tools','Freemium','Google AI assistant for multimodal tasks.',['ai','google','assistant']),
  R('Midjourney','https://www.midjourney.com','ai-tools','Paid','AI image generation for art and concepts.',['ai','image','design']),
  R('Runway','https://runwayml.com','ai-tools','Freemium','AI video and creative media tools.',['ai','video','creative']),
  R('ElevenLabs','https://elevenlabs.io','ai-tools','Freemium','AI voice generation and text-to-speech.',['ai','voice','audio']),
  R('Hugging Face','https://huggingface.co','ai-tools','Freemium','Open platform for AI models, datasets, and apps.',['ai','models','open-source']),
  R('Poe','https://poe.com','ai-tools','Freemium','Use multiple AI models in one place.',['ai','chat','models']),
  R('Gamma','https://gamma.app','ai-tools','Freemium','AI-powered presentations, docs, and webpages.',['ai','presentations','docs']),
  R('NotebookLM','https://notebooklm.google.com','ai-tools','Free','AI research notebook grounded in your sources.',['ai','research','notes']),
  R('Canva Magic Studio','https://www.canva.com/magic/','ai-tools','Freemium','AI design tools inside Canva.',['ai','design','canva']),
  R('Adobe Firefly','https://firefly.adobe.com','ai-tools','Freemium','Adobe generative AI for images and design.',['ai','image','adobe']),
  R('Leonardo AI','https://leonardo.ai','ai-tools','Freemium','AI image generation for creators and designers.',['ai','image','art']),
  R('Stable Diffusion','https://stability.ai','ai-tools','Freemium','Open image generation models and tools.',['ai','image','open-source']),
  R('Copy.ai','https://www.copy.ai','ai-tools','Freemium','AI copywriting and marketing workflows.',['ai','copywriting','marketing']),
  R('Jasper','https://www.jasper.ai','ai-tools','Paid','AI content platform for marketing teams.',['ai','marketing','content']),
  R('Zapier AI','https://zapier.com/ai','ai-tools','Freemium','AI automation across apps and workflows.',['ai','automation','workflow']),
  R('Notion AI','https://www.notion.so/product/ai','ai-tools','Paid','AI writing and summarization inside Notion.',['ai','notes','productivity']),
  R('QuillBot','https://quillbot.com','ai-tools','Freemium','AI paraphrasing and writing assistant.',['ai','writing','paraphrase'])
);
resources.push(
  R('GitHub','https://github.com','developer-tools','Freemium','Code hosting, collaboration, and open source.',['code','git','open-source']),
  R('VS Code','https://code.visualstudio.com','developer-tools','Free','Popular code editor by Microsoft.',['editor','code','microsoft']),
  R('Vercel','https://vercel.com','developer-tools','Freemium','Frontend deployment and hosting platform.',['hosting','deploy','frontend']),
  R('Netlify','https://www.netlify.com','developer-tools','Freemium','Web hosting and deployment workflow.',['hosting','deploy','web']),
  R('Supabase','https://supabase.com','developer-tools','Freemium','Open source Firebase alternative with Postgres.',['backend','database','open-source']),
  R('Firebase','https://firebase.google.com','developer-tools','Freemium','Google app backend platform.',['backend','auth','database']),
  R('Postman','https://www.postman.com','developer-tools','Freemium','API development and testing platform.',['api','testing','dev']),
  R('Docker','https://www.docker.com','developer-tools','Freemium','Container platform for building and shipping apps.',['containers','devops','deploy']),
  R('Render','https://render.com','developer-tools','Freemium','Cloud hosting for web apps, APIs, and databases.',['hosting','cloud','deploy']),
  R('Railway','https://railway.com','developer-tools','Freemium','Simple cloud platform for deploying apps.',['hosting','deploy','cloud']),
  R('Cloudflare','https://www.cloudflare.com','developer-tools','Freemium','CDN, security, DNS, and edge platform.',['cdn','security','dns']),
  R('Sentry','https://sentry.io','developer-tools','Freemium','Error monitoring and performance tracking.',['monitoring','errors','dev']),
  R('GitLab','https://gitlab.com','developer-tools','Freemium','DevOps platform for code and CI/CD.',['git','ci-cd','devops']),
  R('Stack Overflow','https://stackoverflow.com','developer-tools','Free','Developer Q&A community.',['community','q&a','code']),
  R('MDN Web Docs','https://developer.mozilla.org','developer-tools','Free','Authoritative web development documentation.',['docs','web','learning']),
  R('DevDocs','https://devdocs.io','developer-tools','Free','Fast unified API documentation browser.',['docs','api','reference']),
  R('CodePen','https://codepen.io','developer-tools','Freemium','Frontend code playground and demos.',['frontend','playground','css']),
  R('JSFiddle','https://jsfiddle.net','developer-tools','Free','Online code editor for web snippets.',['playground','js','web']),
  R('Can I use','https://caniuse.com','developer-tools','Free','Browser support tables for web features.',['browser','css','web']),
  R('Regex101','https://regex101.com','developer-tools','Free','Regex tester and debugger.',['regex','testing','utility'])
);
resources.push(
  R('Figma','https://www.figma.com','design-ui','Freemium','Collaborative interface design tool.',['design','ui','collaboration']),
  R('Dribbble','https://dribbble.com','design-ui','Freemium','Design inspiration and portfolio community.',['inspiration','design','portfolio']),
  R('Behance','https://www.behance.net','design-ui','Free','Creative portfolios and design showcases.',['portfolio','inspiration','design']),
  R('Awwwards','https://www.awwwards.com','design-ui','Freemium','Web design inspiration and awards.',['web','inspiration','awards']),
  R('Mobbin','https://mobbin.com','design-ui','Freemium','Real mobile and web UI patterns.',['ui','patterns','mobile']),
  R('UI8','https://ui8.net','design-ui','Paid','Premium UI kits and design assets.',['ui-kit','assets','design']),
  R('Coolors','https://coolors.co','design-ui','Freemium','Color palette generator.',['color','palette','design']),
  R('Font Awesome','https://fontawesome.com','design-ui','Freemium','Icon library for web projects.',['icons','ui','assets']),
  R('Lucide','https://lucide.dev','design-ui','Free','Clean open-source icon set.',['icons','open-source','ui']),
  R('Google Fonts','https://fonts.google.com','design-ui','Free','Free fonts for web and design.',['fonts','typography','free']),
  R('Material Design','https://m3.material.io','design-ui','Free','Google design system and guidelines.',['design-system','guidelines','ui']),
  R('Tailwind UI','https://tailwindui.com','design-ui','Paid','Official Tailwind CSS components.',['tailwind','components','ui']),
  R('shadcn/ui','https://ui.shadcn.com','design-ui','Free','Reusable UI components built with Radix and Tailwind.',['components','react','open-source']),
  R('Storybook','https://storybook.js.org','design-ui','Free','UI component workshop for frontend teams.',['components','frontend','open-source']),
  R('Framer','https://www.framer.com','design-ui','Freemium','Design and publish websites visually.',['design','website','prototype']),
  R('Penpot','https://penpot.app','design-ui','Free','Open-source design and prototyping platform.',['design','open-source','prototype']),
  R('LottieFiles','https://lottiefiles.com','design-ui','Freemium','Motion graphics and Lottie animations.',['animation','motion','assets']),
  R('Iconify','https://iconify.design','design-ui','Free','Unified access to many icon sets.',['icons','open-source','ui']),
  R('Realtime Colors','https://www.realtimecolors.com','design-ui','Free','Visualize color palettes on a real UI.',['color','ui','palette']),
  R('Page Collective','https://pagecollective.com','design-ui','Free','Landing page inspiration gallery.',['landing-page','inspiration','web'])
);
resources.push(
  R('Webflow','https://webflow.com','no-code-builders','Freemium','Visual website builder with CMS and hosting.',['website','builder','cms']),
  R('Wix','https://www.wix.com','no-code-builders','Freemium','Website builder for businesses and creators.',['website','builder','small-business']),
  R('Shopify','https://www.shopify.com','no-code-builders','Paid','E-commerce platform for online stores.',['ecommerce','store','business']),
  R('Bubble','https://bubble.io','no-code-builders','Freemium','Build web apps without code.',['app','no-code','builder']),
  R('Airtable','https://www.airtable.com','no-code-builders','Freemium','Spreadsheet-database hybrid for workflows.',['database','workflow','no-code']),
  R('Zapier','https://zapier.com','no-code-builders','Freemium','Automate workflows between apps.',['automation','integration','workflow']),
  R('Make','https://www.make.com','no-code-builders','Freemium','Visual automation platform for complex workflows.',['automation','workflow','no-code']),
  R('Notion','https://www.notion.so','no-code-builders','Freemium','All-in-one docs, wiki, and project workspace.',['docs','workspace','productivity']),
  R('Softr','https://www.softr.io','no-code-builders','Freemium','Build apps and portals from Airtable/Sheets.',['no-code','app','portal']),
  R('Glide','https://www.glideapps.com','no-code-builders','Freemium','Create mobile/web apps from spreadsheets.',['no-code','app','mobile']),
  R('Carrd','https://carrd.co','no-code-builders','Freemium','Simple one-page website builder.',['website','landing-page','simple']),
  R('Typedream','https://typedream.com','no-code-builders','Freemium','Website builder with a Notion-like feel.',['website','builder','startup']),
  R('WordPress','https://wordpress.org','no-code-builders','Free','Open-source CMS and website platform.',['cms','website','open-source']),
  R('Squarespace','https://www.squarespace.com','no-code-builders','Paid','Website builder with polished templates.',['website','templates','builder']),
  R('Retool','https://retool.com','no-code-builders','Freemium','Build internal tools quickly.',['internal-tools','builder','apps']),
  R('FlutterFlow','https://www.flutterflow.io','no-code-builders','Freemium','Visual app builder for Flutter apps.',['app','flutter','no-code']),
  R('Tally','https://tally.so','no-code-builders','Freemium','Simple form builder with generous free tier.',['forms','no-code','surveys']),
  R('Stripe','https://stripe.com','no-code-builders','Paid','Payments infrastructure for internet business.',['payments','business','api']),
  R('Gumroad','https://gumroad.com','no-code-builders','Freemium','Sell digital products simply.',['creator','ecommerce','digital-products']),
  R('Lemon Squeezy','https://www.lemonsqueezy.com','no-code-builders','Paid','Payments and sales platform for digital products.',['payments','saas','digital-products'])
);
resources.push(
  R('Todoist','https://todoist.com','productivity','Freemium','Task manager for personal and team productivity.',['tasks','planning','productivity']),
  R('TickTick','https://ticktick.com','productivity','Freemium','Tasks, calendar, and habit tracking in one app.',['tasks','habits','calendar']),
  R('Trello','https://trello.com','productivity','Freemium','Kanban boards for projects and tasks.',['kanban','projects','teams']),
  R('Asana','https://asana.com','productivity','Freemium','Work management for teams.',['projects','teams','workflow']),
  R('Linear','https://linear.app','productivity','Freemium','Issue tracking for product and engineering teams.',['issues','product','engineering']),
  R('ClickUp','https://clickup.com','productivity','Freemium','All-in-one productivity and project platform.',['projects','docs','tasks']),
  R('Google Calendar','https://calendar.google.com','productivity','Free','Scheduling and calendar management.',['calendar','schedule','google']),
  R('Calendly','https://calendly.com','productivity','Freemium','Scheduling meetings without back-and-forth.',['scheduling','meetings','calendar']),
  R('Forest','https://www.forestapp.cc','productivity','Paid','Focus timer that gamifies staying off your phone.',['focus','timer','habits']),
  R('Pomofocus','https://pomofocus.io','productivity','Free','Simple Pomodoro timer in the browser.',['focus','pomodoro','timer']),
  R('Raycast','https://www.raycast.com','productivity','Freemium','Mac launcher and productivity tool.',['mac','launcher','workflow']),
  R('Obsidian','https://obsidian.md','productivity','Freemium','Local-first knowledge base and notes.',['notes','knowledge','markdown']),
  R('Logseq','https://logseq.com','productivity','Free','Open-source knowledge management and notes.',['notes','open-source','knowledge']),
  R('Miro','https://miro.com','productivity','Freemium','Collaborative whiteboard for teams.',['whiteboard','collaboration','brainstorm']),
  R('FigJam','https://www.figma.com/figjam/','productivity','Freemium','Online whiteboard for teams by Figma.',['whiteboard','collaboration','figma']),
  R('Slack','https://slack.com','productivity','Freemium','Team messaging and collaboration.',['chat','teams','communication']),
  R('Discord','https://discord.com','productivity','Freemium','Community and team communication platform.',['community','chat','voice']),
  R('Loom','https://www.loom.com','productivity','Freemium','Quick screen recording and video messaging.',['video','screen-recording','async']),
  R('Toggl Track','https://toggl.com/track/','productivity','Freemium','Time tracking for work and projects.',['time-tracking','work','reports']),
  R('RescueTime','https://www.rescuetime.com','productivity','Freemium','Automatic time and focus tracking.',['time-tracking','focus','analytics'])
);
resources.push(
  R('freeCodeCamp','https://www.freecodecamp.org','learning-courses','Free','Free coding curriculum and certifications.',['coding','free','courses']),
  R('The Odin Project','https://www.theodinproject.com','learning-courses','Free','Open-source full-stack web development curriculum.',['web-dev','free','open-source']),
  R('CS50','https://cs50.harvard.edu/x/','learning-courses','Free','Harvard intro to computer science course.',['computer-science','harvard','free']),
  R('Khan Academy','https://www.khanacademy.org','learning-courses','Free','Free lessons across many subjects.',['education','free','learning']),
  R('Coursera','https://www.coursera.org','learning-courses','Freemium','Online courses from universities and companies.',['courses','certificates','university']),
  R('edX','https://www.edx.org','learning-courses','Freemium','University-level online courses.',['courses','education','university']),
  R('Udemy','https://www.udemy.com','learning-courses','Paid','Marketplace for practical online courses.',['courses','skills','marketplace']),
  R('Scrimba','https://scrimba.com','learning-courses','Freemium','Interactive frontend coding courses.',['frontend','coding','interactive']),
  R('Frontend Mentor','https://www.frontendmentor.io','learning-courses','Freemium','Real-world frontend challenges.',['frontend','practice','projects']),
  R('Exercism','https://exercism.org','learning-courses','Free','Practice programming with mentorship.',['coding','practice','free']),
  R('LeetCode','https://leetcode.com','learning-courses','Freemium','Coding interview practice problems.',['interview','algorithms','coding']),
  R('Roadmap.sh','https://roadmap.sh','learning-courses','Free','Developer learning roadmaps and guides.',['roadmaps','developer','learning']),
  R('GeeksforGeeks','https://www.geeksforgeeks.org','learning-courses','Freemium','CS tutorials, DSA, and interview prep.',['dsa','tutorials','interview']),
  R('W3Schools','https://www.w3schools.com','learning-courses','Free','Beginner-friendly web development tutorials.',['web','tutorials','beginner']),
  R('MDN Learn','https://developer.mozilla.org/en-US/Learn','learning-courses','Free','Mozilla learning resources for web development.',['web','mdn','learning']),
  R('YouTube','https://www.youtube.com','learning-courses','Free','Video platform with huge educational content.',['video','learning','free']),
  R('Class Central','https://www.classcentral.com','learning-courses','Free','Search and reviews for online courses.',['courses','search','reviews']),
  R('MIT OpenCourseWare','https://ocw.mit.edu','learning-courses','Free','Free MIT course materials.',['mit','university','free']),
  R('Google Digital Garage','https://grow.google/intl/en_in/','learning-courses','Free','Free digital skills courses by Google.',['digital-skills','google','free']),
  R('Duolingo','https://www.duolingo.com','learning-courses','Freemium','Language learning app.',['language','learning','app'])
);
resources.push(
  R('Google Analytics','https://analytics.google.com','marketing-seo','Free','Website analytics by Google.',['analytics','seo','google']),
  R('Google Search Console','https://search.google.com/search-console','marketing-seo','Free','Monitor website search performance.',['seo','google','search']),
  R('Ahrefs','https://ahrefs.com','marketing-seo','Paid','SEO tools for backlinks, keywords, and audits.',['seo','backlinks','keywords']),
  R('Semrush','https://www.semrush.com','marketing-seo','Paid','All-in-one marketing and SEO toolkit.',['seo','marketing','analytics']),
  R('Ubersuggest','https://neilpatel.com/ubersuggest/','marketing-seo','Freemium','Keyword research and SEO insights.',['seo','keywords','research']),
  R('Mailchimp','https://mailchimp.com','marketing-seo','Freemium','Email marketing and automation platform.',['email','marketing','newsletter']),
  R('ConvertKit','https://convertkit.com','marketing-seo','Freemium','Email marketing for creators.',['email','creators','newsletter']),
  R('Beehiiv','https://www.beehiiv.com','marketing-seo','Freemium','Newsletter platform for growth.',['newsletter','growth','creators']),
  R('Buffer','https://buffer.com','marketing-seo','Freemium','Social media scheduling and analytics.',['social-media','scheduling','marketing']),
  R('Hootsuite','https://www.hootsuite.com','marketing-seo','Paid','Social media management platform.',['social-media','management','marketing']),
  R('HubSpot','https://www.hubspot.com','marketing-seo','Freemium','CRM and marketing platform.',['crm','marketing','sales']),
  R('Moz','https://moz.com','marketing-seo','Freemium','SEO software and learning resources.',['seo','tools','learning']),
  R('AnswerThePublic','https://answerthepublic.com','marketing-seo','Freemium','Discover what people search for.',['seo','research','keywords']),
  R('Hotjar','https://www.hotjar.com','marketing-seo','Freemium','Heatmaps and user behavior analytics.',['analytics','ux','heatmaps']),
  R('Plausible','https://plausible.io','marketing-seo','Paid','Privacy-friendly web analytics.',['analytics','privacy','web']),
  R('Meta Business Suite','https://business.facebook.com','marketing-seo','Free','Manage Facebook/Instagram marketing.',['social-media','meta','ads']),
  R('Google Trends','https://trends.google.com','marketing-seo','Free','Explore search trends over time.',['trends','research','google']),
  R('Product Hunt','https://www.producthunt.com','marketing-seo','Free','Launch and discover new products.',['launch','products','community']),
  R('SparkToro','https://sparktoro.com','marketing-seo','Freemium','Audience research tool.',['audience','research','marketing']),
  R('Similarweb','https://www.similarweb.com','marketing-seo','Freemium','Website traffic and competitive insights.',['analytics','competitive','traffic'])
);
resources.push(
  R('Canva','https://www.canva.com','content-creation','Freemium','Design tool for social posts, docs, and more.',['design','social','templates']),
  R('CapCut','https://www.capcut.com','content-creation','Freemium','Video editor popular with creators.',['video','editor','creators']),
  R('Descript','https://www.descript.com','content-creation','Freemium','Edit video/audio by editing text.',['video','audio','editing']),
  R('Adobe Express','https://www.adobe.com/express/','content-creation','Freemium','Quick content creation by Adobe.',['design','social','adobe']),
  R('Figma Community','https://www.figma.com/community','content-creation','Free','Templates and design resources from creators.',['templates','design','community']),
  R('Pexels','https://www.pexels.com','content-creation','Free','Free stock photos and videos.',['photos','video','free']),
  R('Unsplash','https://unsplash.com','content-creation','Free','Free high-quality photos.',['photos','free','images']),
  R('Pixabay','https://pixabay.com','content-creation','Free','Free images, videos, and music.',['images','video','free']),
  R('Remove.bg','https://www.remove.bg','content-creation','Freemium','Remove image backgrounds automatically.',['image','background','ai']),
  R('TinyPNG','https://tinypng.com','content-creation','Free','Compress PNG and WebP images.',['images','compression','utility']),
  R('VEED','https://www.veed.io','content-creation','Freemium','Online video editor for creators.',['video','editor','subtitles']),
  R('Substack','https://substack.com','content-creation','Freemium','Newsletter publishing platform.',['newsletter','writing','creators']),
  R('Medium','https://medium.com','content-creation','Freemium','Publishing platform for articles.',['writing','blog','publishing']),
  R('Anchor','https://podcasters.spotify.com','content-creation','Free','Podcast hosting and distribution by Spotify.',['podcast','audio','spotify']),
  R('OBS Studio','https://obsproject.com','content-creation','Free','Open-source streaming and recording software.',['streaming','recording','open-source']),
  R('Linktree','https://linktr.ee','content-creation','Freemium','Link-in-bio page for creators.',['bio-link','creators','social']),
  R('Bitly','https://bitly.com','content-creation','Freemium','Link shortening and tracking.',['links','tracking','marketing']),
  R('Hypefury','https://hypefury.com','content-creation','Paid','Social media scheduling for creators.',['social','twitter','scheduling']),
  R('Typefully','https://typefully.com','content-creation','Freemium','Write and schedule social posts.',['writing','social','scheduling']),
  R('Pinterest','https://www.pinterest.com','content-creation','Free','Visual discovery and inspiration platform.',['inspiration','visual','social'])
);
resources.push(
  R('DaVinci Resolve','https://www.blackmagicdesign.com/products/davinciresolve','video-audio','Freemium','Professional video editing and color grading.',['video','editing','pro']),
  R('Audacity','https://www.audacityteam.org','video-audio','Free','Open-source audio editor.',['audio','editing','open-source']),
  R('HandBrake','https://handbrake.fr','video-audio','Free','Open-source video transcoder.',['video','converter','open-source']),
  R('Kapwing','https://www.kapwing.com','video-audio','Freemium','Online video editor and meme maker.',['video','editor','online']),
  R('Clipchamp','https://clipchamp.com','video-audio','Freemium','Browser-based video editor by Microsoft.',['video','editor','microsoft']),
  R('Adobe Podcast','https://podcast.adobe.com','video-audio','Freemium','AI audio recording and enhancement.',['audio','podcast','ai']),
  R('Riverside','https://riverside.fm','video-audio','Freemium','Remote podcast and video recording studio.',['podcast','recording','remote']),
  R('Spotify for Creators','https://creators.spotify.com','video-audio','Free','Tools for podcast creators on Spotify.',['podcast','spotify','creators']),
  R('SoundCloud','https://soundcloud.com','video-audio','Freemium','Audio sharing and music discovery platform.',['music','audio','community']),
  R('YouTube Studio','https://studio.youtube.com','video-audio','Free','Manage and grow a YouTube channel.',['youtube','creator','analytics']),
  R('TikTok','https://www.tiktok.com','video-audio','Free','Short-form video platform.',['video','social','short-form']),
  R('Vimeo','https://vimeo.com','video-audio','Freemium','Video hosting for creators and businesses.',['video','hosting','creators']),
  R('FFmpeg','https://ffmpeg.org','video-audio','Free','Powerful open-source multimedia toolkit.',['video','audio','open-source']),
  R('Auphonic','https://auphonic.com','video-audio','Freemium','Automatic audio post-production.',['audio','podcast','cleanup']),
  R('GarageBand','https://www.apple.com/mac/garageband/','video-audio','Free','Music creation app for Apple devices.',['music','audio','apple']),
  R('LMMS','https://lmms.io','video-audio','Free','Open-source music production software.',['music','daw','open-source']),
  R('Artlist','https://artlist.io','video-audio','Paid','Music and SFX licensing for creators.',['music','sfx','licensing']),
  R('Epidemic Sound','https://www.epidemicsound.com','video-audio','Paid','Royalty-free music for videos.',['music','royalty-free','video']),
  R('HeyGen','https://www.heygen.com','video-audio','Freemium','AI avatar video generation.',['ai','video','avatars']),
  R('Synthesia','https://www.synthesia.io','video-audio','Paid','AI video creation with avatars.',['ai','video','business'])
);
resources.push(
  R('Notion','https://www.notion.so','writing-notes','Freemium','Connected docs, notes, and wikis.',['notes','docs','wiki']),
  R('Obsidian','https://obsidian.md','writing-notes','Freemium','Local-first markdown knowledge base.',['markdown','notes','knowledge']),
  R('Google Docs','https://docs.google.com','writing-notes','Free','Collaborative document editor.',['docs','writing','google']),
  R('Microsoft OneNote','https://www.onenote.com','writing-notes','Freemium','Digital notebook by Microsoft.',['notes','microsoft','notebook']),
  R('Craft','https://www.craft.do','writing-notes','Freemium','Beautiful docs and notes app for Apple users.',['docs','apple','notes']),
  R('Roam Research','https://roamresearch.com','writing-notes','Paid','Networked thought knowledge tool.',['knowledge','notes','backlinks']),
  R('Logseq','https://logseq.com','writing-notes','Free','Open-source outliner and knowledge base.',['open-source','notes','outliner']),
  R('Typora','https://typora.io','writing-notes','Paid','Minimal markdown editor.',['markdown','writing','editor']),
  R('Zettlr','https://www.zettlr.com','writing-notes','Free','Markdown editor for academic writing.',['markdown','academic','writing']),
  R('Joplin','https://joplinapp.org','writing-notes','Free','Open-source note-taking and to-do app.',['notes','open-source','markdown']),
  R('Standard Notes','https://standardnotes.com','writing-notes','Freemium','Private and encrypted notes app.',['privacy','notes','encrypted']),
  R('Hemingway Editor','https://hemingwayapp.com','writing-notes','Freemium','Improve writing clarity and readability.',['writing','editing','readability']),
  R('Grammarly','https://www.grammarly.com','writing-notes','Freemium','Writing assistant for grammar and tone.',['grammar','writing','assistant']),
  R('LanguageTool','https://languagetool.org','writing-notes','Freemium','Open-source grammar and style checker.',['grammar','open-source','writing']),
  R('ZenMode','https://www.zenmode.io','writing-notes','Free','Distraction-free writing in the browser.',['focus','writing','minimal']),
  R('iA Writer','https://ia.net/writer','writing-notes','Paid','Minimal focused writing app.',['writing','minimal','focus']),
  R('Bear','https://www.bear.app','writing-notes','Freemium','Markdown notes app for Apple users.',['notes','apple','markdown']),
  R('Milanote','https://milanote.com','writing-notes','Freemium','Visual workspace for creative projects.',['creative','workspace','notes']),
  R('Google Keep','https://keep.google.com','writing-notes','Free','Simple notes and checklists by Google.',['notes','checklists','google']),
  R('Evernote','https://evernote.com','writing-notes','Freemium','Note organization and web clipping.',['notes','organization','clipping'])
);
resources.push(
  R('LinkedIn','https://www.linkedin.com','career-jobs','Freemium','Professional network and job marketplace.',['jobs','network','career']),
  R('Indeed','https://www.indeed.com','career-jobs','Freemium','Large job search engine.',['jobs','search','career']),
  R('Glassdoor','https://www.glassdoor.com','career-jobs','Freemium','Company reviews, salaries, and jobs.',['jobs','reviews','salaries']),
  R('AngelList/Wellfound','https://wellfound.com','career-jobs','Freemium','Startup jobs and talent marketplace.',['startup','jobs','hiring']),
  R('RemoteOK','https://remoteok.com','career-jobs','Free','Remote job board.',['remote','jobs','work']),
  R('We Work Remotely','https://weworkremotely.com','career-jobs','Free','Remote jobs in tech and design.',['remote','jobs','tech']),
  R('Dribbble Jobs','https://dribbble.com/jobs','career-jobs','Free','Design jobs board by Dribbble.',['design','jobs','creative']),
  R('Behance Jobs','https://www.behance.net/joblist','career-jobs','Free','Creative jobs on Behance.',['design','jobs','creative']),
  R('GitHub Jobs alternative: Hacker News Who is hiring','https://news.ycombinator.com/jobs','career-jobs','Free','Monthly tech hiring thread.',['tech','jobs','community']),
  R('Stack Overflow Jobs alternative: Remote Dev Jobs','https://remotedevjobs.org','career-jobs','Free','Remote developer job listings.',['developer','remote','jobs']),
  R('LeetCode','https://leetcode.com','career-jobs','Freemium','Coding interview prep.',['interview','coding','practice']),
  R('Interviewing.io','https://interviewing.io','career-jobs','Freemium','Mock technical interviews with engineers.',['interview','practice','tech']),
  R('Pramp','https://www.pramp.com','career-jobs','Free','Peer mock interviews.',['interview','practice','peer']),
  R('Exercism','https://exercism.org','career-jobs','Free','Coding practice with mentorship.',['coding','practice','free']),
  R('Indeed Career Guide','https://www.indeed.com/career-advice','career-jobs','Free','Career advice, resume tips, and interview guides.',['career','advice','resume']),
  R('Canva Resume Builder','https://www.canva.com/resumes/templates/','career-jobs','Freemium','Resume templates and builder.',['resume','templates','job']),
  R('Novoresume','https://novoresume.com','career-jobs','Freemium','Online resume builder.',['resume','builder','career']),
  R('Zety','https://zety.com','career-jobs','Freemium','Resume and cover letter builder.',['resume','cover-letter','career']),
  R('Hiration','https://www.hiration.com','career-jobs','Freemium','AI resume and interview prep.',['resume','ai','interview']),
  R('Paths to interesting work: 80,000 Hours','https://80000hours.org','career-jobs','Free','Research on impactful careers.',['career','impact','research'])
);
resources.push(
  R('Stripe Atlas','https://stripe.com/atlas','startup-business','Paid','Start and incorporate a US company online.',['startup','company','legal']),
  R('Y Combinator','https://www.ycombinator.com','startup-business','Free','Startup accelerator and founder resources.',['startup','accelerator','funding']),
  R('Product Hunt','https://www.producthunt.com','startup-business','Free','Launch products and find early users.',['launch','community','startup']),
  R('Indie Hackers','https://www.indiehackers.com','startup-business','Free','Community for bootstrapped founders.',['community','indie','business']),
  R('SaaSHub','https://www.saashub.com','startup-business','Free','SaaS tools and alternatives directory.',['saas','tools','directory']),
  R('Gumroad','https://gumroad.com','startup-business','Freemium','Sell digital products directly.',['digital-products','commerce','creator']),
  R('Lemon Squeezy','https://www.lemonsqueezy.com','startup-business','Paid','Payments and tax handling for digital goods.',['payments','tax','saas']),
  R('Paddle','https://www.paddle.com','startup-business','Paid','Payments and subscription platform for software.',['payments','subscriptions','saas']),
  R('Notion','https://www.notion.so','startup-business','Freemium','Docs, wikis, and planning for startups.',['docs','planning','wiki']),
  R('Airtable','https://www.airtable.com','startup-business','Freemium','Flexible database and workflow tool.',['database','workflow','operations']),
  R('Xero','https://www.xero.com','startup-business','Paid','Cloud accounting software for small business.',['accounting','finance','business']),
  R('QuickBooks','https://quickbooks.intuit.com','startup-business','Paid','Accounting and bookkeeping platform.',['accounting','bookkeeping','finance']),
  R('Slack','https://slack.com','startup-business','Freemium','Team communication for startups.',['communication','team','chat']),
  R('Linear','https://linear.app','startup-business','Freemium','Issue tracking and product planning.',['issues','planning','product']),
  R('Amplitude','https://amplitude.com','startup-business','Freemium','Product analytics platform.',['analytics','product','data']),
  R('Mixpanel','https://mixpanel.com','startup-business','Freemium','Event and product analytics.',['analytics','product','events']),
  R('Intercom','https://www.intercom.com','startup-business','Paid','Customer messaging and support platform.',['support','messaging','crm']),
  R('Crisp','https://crisp.chat','startup-business','Freemium','Customer messaging and helpdesk.',['chat','support','saas']),
  R('DocSend','https://www.docsend.com','startup-business','Paid','Secure document sharing and analytics.',['documents','analytics','fundraising']),
  R('Carta','https://carta.com','startup-business','Freemium','Cap table and equity management.',['equity','cap-table','startup'])
);
resources.push(
  R('GitHub','https://github.com','open-source','Freemium','Where most open-source projects live.',['git','code','community']),
  R('GitLab','https://gitlab.com','open-source','Freemium','Open DevOps platform and source hosting.',['git','devops','open-source']),
  R('Codeberg','https://codeberg.org','open-source','Free','Community-run open-source code hosting.',['git','community','nonprofit']),
  R('Linux','https://www.kernel.org','open-source','Free','The open-source operating system kernel.',['linux','kernel','os']),
  R('Mozilla','https://www.mozilla.org','open-source','Free','Creator of Firefox and open web projects.',['firefox','browser','privacy']),
  R('Apache Foundation','https://www.apache.org','open-source','Free','Open-source software foundation.',['foundation','software','community']),
  R('Free Software Foundation','https://www.fsf.org','open-source','Free','Advocacy for free software and user freedom.',['freedom','license','community']),
  R('OpenSSF','https://openssf.org','open-source','Free','Open source security foundation.',['security','foundation','community']),
  R('Awesome Lists','https://github.com/sindresorhus/awesome','open-source','Free','Curated lists of awesome open-source projects.',['lists','resources','github']),
  R('Product Hunt Open Source','https://www.producthunt.com/topics/open-source','open-source','Free','Discover new open-source products.',['discovery','products','community']),
  R('Hacker News','https://news.ycombinator.com','open-source','Free','Tech community where open-source projects launch.',['community','tech','news']),
  R('Lobste.rs','https://lobste.rs','open-source','Free','Community for computing-focused discussion.',['community','tech','discussion']),
  R('Dev.to','https://dev.to','open-source','Free','Developer writing and community platform.',['community','writing','dev']),
  R('Hashnode','https://hashnode.com','open-source','Freemium','Developer blogging community.',['blogging','community','dev']),
  R('Sourcegraph','https://sourcegraph.com','open-source','Freemium','Code search across repositories.',['code-search','open-source','developer']),
  R('Open Hub','https://www.openhub.net','open-source','Free','Directory of open-source projects and stats.',['directory','stats','projects']),
  R('Libraries.io','https://libraries.io','open-source','Free','Discover packages and dependencies.',['packages','dependencies','discovery']),
  R('NPM','https://www.npmjs.com','open-source','Free','JavaScript package registry.',['npm','packages','javascript']),
  R('PyPI','https://pypi.org','open-source','Free','Python package index.',['python','packages','registry']),
  R('Crates.io','https://crates.io','open-source','Free','Rust package registry.',['rust','packages','registry'])
);
resources.push(
  R('Have I Been Pwned','https://haveibeenpwned.com','cybersecurity-privacy','Free','Check if your email appeared in a data breach.',['breach','email','security']),
  R('uBlock Origin','https://github.com/gorhill/uBlock','cybersecurity-privacy','Free','Open-source content blocker.',['privacy','browser','open-source']),
  R('Privacy Badger','https://privacybadger.org','cybersecurity-privacy','Free','Browser extension that blocks trackers.',['privacy','tracking','browser']),
  R('DuckDuckGo','https://duckduckgo.com','cybersecurity-privacy','Free','Privacy-focused search engine.',['search','privacy','browser']),
  R('Brave Browser','https://brave.com','cybersecurity-privacy','Free','Privacy-focused web browser.',['browser','privacy','ads']),
  R('Bitwarden','https://bitwarden.com','cybersecurity-privacy','Freemium','Open-source password manager.',['passwords','open-source','security']),
  R('1Password','https://1password.com','cybersecurity-privacy','Paid','Password manager for teams and individuals.',['passwords','security','teams']),
  R('Proton Mail','https://proton.me/mail','cybersecurity-privacy','Freemium','Encrypted email service.',['email','encryption','privacy']),
  R('Tails','https://tails.boum.org','cybersecurity-privacy','Free','Privacy-focused live operating system.',['os','privacy','security']),
  R('Tor Project','https://www.torproject.org','cybersecurity-privacy','Free','Privacy and anonymity network.',['privacy','anonymity','network']),
  R('Mozilla Monitor','https://monitor.mozilla.org','cybersecurity-privacy','Free','Breach alert service by Mozilla.',['breach','monitor','privacy']),
  R('Dehashed alternative: Intelx','https://intelx.io','cybersecurity-privacy','Freemium','Threat intelligence and breach search.',['breach','security','intelligence']),
  R('UrlScan.io','https://urlscan.io','cybersecurity-privacy','Freemium','Scan suspicious URLs safely.',['url','scan','security']),
  R('VirusTotal','https://www.virustotal.com','cybersecurity-privacy','Free','Analyze files and URLs for malware.',['malware','scan','security']),
  R('Snyk','https://snyk.io','cybersecurity-privacy','Freemium','Find and fix vulnerabilities in code and dependencies.',['code','vulnerabilities','dev']),
  R('OWASP','https://owasp.org','cybersecurity-privacy','Free','Open web application security project.',['security','web','community']),
  R('PortSwigger Web Security Academy','https://portswigger.net/web-security','cybersecurity-privacy','Free','Free web security training.',['security','learning','web']),
  R('Security Trailhead: Google Security Learning','https://security.googleblog.com','cybersecurity-privacy','Free','Google security updates and learning resources.',['security','blog','learning']),
  R('Krebs on Security','https://krebsonsecurity.com','cybersecurity-privacy','Free','Security news and investigation blog.',['security','news','blog']),
  R('Schneier on Security','https://www.schneier.com','cybersecurity-privacy','Free','Security expert blog and essays.',['security','blog','expert'])
);
resources.push(
  R('Google Sheets','https://sheets.google.com','data-analytics','Free','Spreadsheets for analysis and collaboration.',['spreadsheet','analysis','google']),
  R('Microsoft Excel','https://www.microsoft.com/en-us/microsoft-365/excel','data-analytics','Paid','Powerful spreadsheet software.',['spreadsheet','analysis','microsoft']),
  R('Looker Studio','https://lookerstudio.google.com','data-analytics','Free','Create dashboards and reports.',['dashboard','reports','google']),
  R('Tableau Public','https://public.tableau.com','data-analytics','Free','Public data visualization platform.',['visualization','data','public']),
  R('Power BI','https://powerbi.microsoft.com','data-analytics','Freemium','Business intelligence platform by Microsoft.',['bi','dashboards','microsoft']),
  R('Metabase','https://www.metabase.com','data-analytics','Freemium','Open-source business intelligence tool.',['bi','open-source','sql']),
  R('Apache Superset','https://superset.apache.org','data-analytics','Free','Open-source data exploration and dashboards.',['bi','open-source','data']),
  R('Grafana','https://grafana.com','data-analytics','Freemium','Monitoring and observability dashboards.',['monitoring','dashboards','data']),
  R('Observable','https://observablehq.com','data-analytics','Freemium','Notebooks for data visualization.',['notebooks','visualization','data']),
  R('Datawrapper','https://www.datawrapper.de','data-analytics','Freemium','Create charts and maps for the web.',['charts','maps','visualization']),
  R('Flourish','https://flourish.studio','data-analytics','Freemium','Interactive data visualization and storytelling.',['visualization','stories','data']),
  R('KNIME','https://www.knime.com','data-analytics','Freemium','Visual workflow analytics platform.',['workflow','analytics','data']),
  R('RapidMiner','https://rapidminer.com','data-analytics','Freemium','Data science and machine learning platform.',['ml','data','analytics']),
  R('Orange','https://orangedatamining.com','data-analytics','Free','Visual data mining and machine learning tool.',['ml','visual','open-source']),
  R('Jupyter','https://jupyter.org','data-analytics','Free','Notebooks for data science and research.',['notebooks','python','research']),
  R('Colab','https://colab.research.google.com','data-analytics','Freemium','Google hosted Jupyter notebooks.',['jupyter','python','google']),
  R('BigQuery','https://cloud.google.com/bigquery','data-analytics','Freemium','Serverless data warehouse by Google.',['warehouse','sql','google']),
  R('Snowflake','https://www.snowflake.com','data-analytics','Paid','Cloud data platform.',['warehouse','cloud','data']),
  R('Kaggle','https://www.kaggle.com','data-analytics','Free','Datasets, notebooks, and data science competitions.',['datasets','ml','community']),
  R('Data.gov','https://data.gov','data-analytics','Free','US government open data portal.',['datasets','government','public'])
);
resources.push(
  R('Khan Academy','https://www.khanacademy.org','student-resources','Free','Free lessons for students across subjects.',['study','free','education']),
  R('Coursera','https://www.coursera.org','student-resources','Freemium','University courses for skill building.',['courses','university','study']),
  R('edX','https://www.edx.org','student-resources','Freemium','Free and paid university courses.',['courses','university','free']),
  R('MIT OpenCourseWare','https://ocw.mit.edu','student-resources','Free','Free MIT course materials.',['mit','courses','free']),
  R('Zotero','https://www.zotero.org','student-resources','Free','Reference manager for research and citations.',['research','citations','free']),
  R('Mendeley','https://www.mendeley.com','student-resources','Freemium','Reference manager and academic network.',['research','citations','academic']),
  R('Google Scholar','https://scholar.google.com','student-resources','Free','Search academic papers and citations.',['research','papers','google']),
  R('Semantic Scholar','https://www.semanticscholar.org','student-resources','Free','AI-powered academic paper search.',['research','papers','ai']),
  R('Project Gutenberg','https://www.gutenberg.org','student-resources','Free','Free public domain ebooks.',['books','ebooks','free']),
  R('Standard Ebooks','https://standardebooks.org','student-resources','Free','High-quality public domain ebooks.',['books','ebooks','public-domain']),
  R('Internet Archive','https://archive.org','student-resources','Free','Digital library of books, media, and software.',['library','archive','free']),
  R('Wolfram Alpha','https://www.wolframalpha.com','student-resources','Freemium','Computational knowledge engine for homework.',['math','computation','study']),
  R('Desmos','https://www.desmos.com','student-resources','Free','Graphing calculator and math tools.',['math','graphing','free']),
  R('Grammarly','https://www.grammarly.com','student-resources','Freemium','Writing assistant for essays and papers.',['writing','grammar','essays']),
  R('Canva for Education','https://www.canva.com/education/','student-resources','Free','Design tools for students and teachers.',['design','education','free']),
  R('Notion for Students','https://www.notion.so/students','student-resources','Freemium','Templates and workspace setup for students.',['notes','templates','students']),
  R('Forest','https://www.forestapp.cc','student-resources','Paid','Focus app to avoid phone distraction.',['focus','study','habits']),
  R('Quizlet','https://quizlet.com','student-resources','Freemium','Flashcards and study games.',['flashcards','study','learning']),
  R('Anki','https://apps.ankiweb.net','student-resources','Free','Spaced repetition flashcard app.',['flashcards','memorization','open-source']),
  R('Scholarships.com','https://www.scholarships.com','student-resources','Free','Scholarship search platform.',['scholarships','funding','students'])
);
resources.push(
  R('Reddit','https://www.reddit.com','communities-forums','Free','Large network of interest-based communities.',['forum','community','discussion']),
  R('Hacker News','https://news.ycombinator.com','communities-forums','Free','Tech and startup discussion community.',['tech','startup','discussion']),
  R('Lobste.rs','https://lobste.rs','communities-forums','Free','Computing-focused link aggregation and discussion.',['computing','tech','community']),
  R('IndieWeb','https://indieweb.org','communities-forums','Free','Community building the independent web.',['open-web','indie','community']),
  R('Stack Overflow','https://stackoverflow.com','communities-forums','Free','Developer questions and answers.',['developers','q&a','community']),
  R('Dev.to','https://dev.to','communities-forums','Free','Developer blogs and discussions.',['developers','blogging','community']),
  R('Hashnode','https://hashnode.com','communities-forums','Freemium','Developer blogging and community.',['developers','blog','community']),
  R('Indie Hackers','https://www.indiehackers.com','communities-forums','Free','Founder and bootstrapping community.',['founders','business','community']),
  R('Product Hunt','https://www.producthunt.com','communities-forums','Free','Product discovery and maker community.',['products','makers','community']),
  R('Dribbble','https://dribbble.com','communities-forums','Freemium','Designer community and inspiration.',['design','portfolio','community']),
  R('Behance','https://www.behance.net','communities-forums','Free','Creative community and portfolios.',['creative','portfolio','community']),
  R('Are.na','https://www.are.na','communities-forums','Freemium','Collaborative visual research platform.',['research','visual','collaboration']),
  R('Discord','https://discord.com','communities-forums','Freemium','Community chat and voice platform.',['chat','voice','community']),
  R('Gitter','https://gitter.im','communities-forums','Freemium','Chat for open-source communities.',['chat','open-source','community']),
  R('Matrix','https://matrix.org','communities-forums','Free','Open standard for secure messaging.',['chat','open-source','privacy']),
  R('Mastodon','https://joinmastodon.org','communities-forums','Free','Decentralized social network.',['social','open-source','fediverse']),
  R('Bluesky','https://bsky.app','communities-forums','Free','Decentralized social network.',['social','fediverse','community']),
  R('Lemmy','https://join-lemmy.org','communities-forums','Free','Federated link aggregation and discussion.',['forum','fediverse','open-source']),
  R('Kbin','https://kbin.pub','communities-forums','Free','Federated community and content platform.',['forum','fediverse','open-source']),
  R('Stack Exchange','https://stackexchange.com','communities-forums','Free','Network of Q&A communities across topics.',['q&a','community','knowledge'])
);
resources.push(
  R('Unsplash','https://unsplash.com','free-assets','Free','Free high-quality photos.',['photos','free','images']),
  R('Pexels','https://www.pexels.com','free-assets','Free','Free stock photos and videos.',['photos','video','free']),
  R('Pixabay','https://pixabay.com','free-assets','Free','Free images, videos, and music.',['images','video','free']),
  R('Openverse','https://openverse.org','free-assets','Free','Search open-licensed images and audio.',['open-license','images','audio']),
  R('Fontshare','https://www.fontshare.com','free-assets','Free','Free quality variable fonts for commercial use.',['fonts','typography','free']),
  R('Google Fonts','https://fonts.google.com','free-assets','Free','Large library of free web fonts.',['fonts','web','free']),
  R('Font Awesome Free','https://fontawesome.com/download','free-assets','Free','Free icons for web projects.',['icons','free','web']),
  R('Lucide','https://lucide.dev','free-assets','Free','Open-source icon toolkit.',['icons','open-source','ui']),
  R('Heroicons','https://heroicons.com','free-assets','Free','Beautiful hand-crafted SVG icons.',['icons','svg','ui']),
  R('Feather Icons','https://feathericons.com','free-assets','Free','Simply beautiful open-source icons.',['icons','svg','open-source']),
  R('Tabler Icons','https://tabler-icons.io','free-assets','Free','Large set of open-source SVG icons.',['icons','svg','open-source']),
  R('Iconify','https://iconify.design','free-assets','Free','Unified access to many icon sets.',['icons','open-source','ui']),
  R('LottieFiles Free','https://lottiefiles.com/free','free-assets','Freemium','Free animated JSON animations.',['animation','lottie','free']),
  R('Mixkit','https://mixkit.co','free-assets','Free','Free stock video, music, and sound effects.',['video','music','sfx']),
  R('Freesound','https://freesound.org','free-assets','Freemium','Collaborative sound effect library.',['audio','sfx','community']),
  R('Pixabay Music','https://pixabay.com/music/','free-assets','Free','Royalty-free music downloads.',['music','royalty-free','free']),
  R('Canva Templates','https://www.canva.com/templates/','free-assets','Freemium','Templates for social, docs, and presentations.',['templates','design','social']),
  R('Notion Template Gallery','https://www.notion.so/templates','free-assets','Freemium','Community and official Notion templates.',['templates','notion','productivity']),
  R('UI Faces','https://uifaces.co','free-assets','Freemium','Avatars for mockups and prototypes.',['avatars','mockups','ui']),
  R('Grain Texture','https://www.transparenttextures.com','free-assets','Free','Seamless textures for design backgrounds.',['textures','backgrounds','design'])
);
resources.push(
  R('Regex101','https://regex101.com','utilities-converters','Free','Regex tester and debugger.',['regex','developer','utility']),
  R('JSON Formatter','https://jsonformatter.org','utilities-converters','Free','Format, validate, and convert JSON.',['json','format','utility']),
  R('Prettier','https://prettier.io','utilities-converters','Free','Code formatter for many languages.',['code','format','developer']),
  R('Convertio','https://convertio.co','utilities-converters','Freemium','Convert files between many formats.',['converter','files','utility']),
  R('CloudConvert','https://cloudconvert.com','utilities-converters','Freemium','Online file converter.',['converter','files','utility']),
  R('TinyPNG','https://tinypng.com','utilities-converters','Free','Compress PNG and WebP images.',['images','compress','utility']),
  R('Squoosh','https://squoosh.app','utilities-converters','Free','Image compression in your browser.',['images','compress','browser']),
  R('Remove.bg','https://www.remove.bg','utilities-converters','Freemium','Remove image backgrounds automatically.',['images','background','ai']),
  R('ILovePDF','https://www.ilovepdf.com','utilities-converters','Freemium','PDF tools and converters.',['pdf','converter','utility']),
  R('Smallpdf','https://smallpdf.com','utilities-converters','Freemium','PDF tools for everyday use.',['pdf','utility','converter']),
  R('QR Code Generator','https://www.qr-code-generator.com','utilities-converters','Freemium','Create QR codes with customization.',['qr','generator','utility']),
  R('GoURL','https://goqr.me','utilities-converters','Free','Generate QR codes online.',['qr','free','utility']),
  R('Timestamp Converter','https://www.epochconverter.com','utilities-converters','Free','Unix timestamp conversion tool.',['timestamp','developer','utility']),
  R('CyberChef','https://gchq.github.io/CyberChef/','utilities-converters','Free','Data encoding, decoding, and analysis tool.',['encoding','security','utility']),
  R('Text Bin','https://www.text-bin.com','utilities-converters','Free','Text utilities and converters.',['text','utility','developer']),
  R('Word Counter','https://wordcounter.net','utilities-converters','Free','Count words and characters.',['writing','word-count','utility']),
  R('Can I use','https://caniuse.com','utilities-converters','Free','Browser support tables for web features.',['browser','css','web']),
  R('What Is My IP','https://www.whatismyip.com','utilities-converters','Free','Check your public IP address.',['ip','network','utility']),
  R('Speedtest','https://www.speedtest.net','utilities-converters','Freemium','Test internet connection speed.',['speed','network','test']),
  R('Webhook.site','https://webhook.site','utilities-converters','Free','Inspect and debug webhooks.',['webhook','developer','testing'])
);
resources.push(
  R('Product Hunt','https://www.producthunt.com','inspiration-discovery','Free','Discover new products daily.',['products','launch','discovery']),
  R('Awwwards','https://www.awwwards.com','inspiration-discovery','Freemium','Award-winning web design inspiration.',['web-design','inspiration','awards']),
  R('Dribbble','https://dribbble.com','inspiration-discovery','Freemium','Design inspiration from creatives.',['design','inspiration','creative']),
  R('Behance','https://www.behance.net','inspiration-discovery','Free','Creative portfolios and showcases.',['portfolio','creative','inspiration']),
  R('Pinterest','https://www.pinterest.com','inspiration-discovery','Free','Visual discovery for ideas and inspiration.',['visual','ideas','inspiration']),
  R('Are.na','https://www.are.na','inspiration-discovery','Freemium','Collaborative visual research and curation.',['research','visual','curation']),
  R('Muz.li','https://muz.li','inspiration-discovery','Freemium','UI and web design inspiration.',['ui','web','inspiration']),
  R('Page Collective','https://pagecollective.com','inspiration-discovery','Free','Landing page inspiration gallery.',['landing-page','inspiration','web']),
  R('Godly','https://godly.website','inspiration-discovery','Freemium','Inspiring website gallery.',['websites','inspiration','design']),
  R('Httpster','https://httpster.net','inspiration-discovery','Free','Great website design examples.',['websites','inspiration','design']),
  R('SiteInspire','https://www.siteinspire.com','inspiration-discovery','Freemium','Web design inspiration gallery.',['websites','inspiration','design']),
  R('Land-book','https://land-book.com','inspiration-discovery','Freemium','Curated landing page inspiration.',['landing-page','inspiration','web']),
  R('One Page Love','https://onepagelove.com','inspiration-discovery','Freemium','One-page website inspiration.',['one-page','websites','inspiration']),
  R('Designspiration','https://www.designspiration.com','inspiration-discovery','Free','Visual inspiration across design fields.',['visual','design','inspiration']),
  R('Coolors','https://coolors.co','inspiration-discovery','Freemium','Color palette generator and explorer.',['color','palette','design']),
  R('Fonts In Use','https://fontsinuse.com','inspiration-discovery','Free','Typography in real-world design.',['typography','fonts','inspiration']),
  R('Typewolf','https://www.typewolf.com','inspiration-discovery','Paid','Typography inspiration and font pairing.',['typography','fonts','web']),
  R('Fontshare','https://www.fontshare.com','inspiration-discovery','Free','Free, quality-checked variable fonts.',['fonts','typography','free']),
  R('Savee','https://savee.it','inspiration-discovery','Freemium','Curated visual inspiration boards.',['visual','curation','inspiration']),
  R('Cosmos','https://www.cosmos.so','inspiration-discovery','Freemium','Visual bookmarking and discovery.',['bookmarks','visual','discovery'])
);
function slugify(value) {
  return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120);
}

function editorialFor(r, cat) {
  const name = r.name;
  const desc = r.description;
  const label = cat ? cat.name : 'Web';
  const lower = label.toLowerCase();
  const shortDesc = desc.length > 110 ? `${desc.slice(0, 107)}...` : desc;
  return {
    problems: [
      {
        problem: `Too much noise in ${label}`,
        problemDetail: `The ${label} space is crowded with lookalike options, so it takes time to find something that is actually maintained and useful.`,
        solution: `${name} keeps it focused`,
        solutionDetail: `${shortDesc} It earns its place by doing one job well.`,
      },
      {
        problem: 'Unclear value before you sign up',
        problemDetail: 'Hidden paywalls and vague pricing make it hard to judge whether a tool is worth trying.',
        solution: `Listed as ${r.pricing}`,
        solutionDetail: `${name} is catalogued as ${r.pricing}, so you know what to expect before you commit.`,
      },
    ],
    notes: [
      {
        title: 'Why it is listed',
        body: `${name} is included because ${desc.charAt(0).toLowerCase()}${desc.slice(1)}`,
        meta: 'WebAtlas editorial',
      },
      {
        title: 'Best for',
        body: `Readers looking for dependable ${lower} resources with clear, practical value.`,
        meta: label,
      },
      {
        title: 'Category',
        body: `${label} · ${r.tags.join(', ')}`,
        meta: 'Tags',
      },
    ],
  };
}

function publishedDateFor(r, index) {
  const base = Date.UTC(2026, 11, 19, 10, 0, 0);
  const days = 3 + (index % 90) * 2;
  const d = new Date(base - days * 24 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

async function main() {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    for (let i = 0; i < cats.length; i += 1) {
      const c = cats[i];
      const slug = c.id;
      await conn.execute(
        'INSERT INTO categories (id,name,slug,icon,visible,sort_order) VALUES (?,?,?,?,1,?) ON DUPLICATE KEY UPDATE name=VALUES(name),slug=VALUES(slug),icon=VALUES(icon),visible=1,sort_order=VALUES(sort_order)',
        [c.id, c.name, slug, c.icon || null, i + 1]
      );
    }

    const idsByCat = Object.fromEntries(cats.map((c) => [c.id, []]));
    for (let index = 0; index < resources.length; index += 1) {
      const r = resources[index];
      const id = `res-${r.category}-${slugify(r.name)}`;
      const domain = (() => { try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch { return ''; } })();
      const cat = cats.find((c) => c.id === r.category);
      const editorial = editorialFor(r, cat);
      const publishedAt = publishedDateFor(r, index);
      const isNew = index < 20 ? 1 : 0;
      const featured = index < 60 ? 1 : 0;
      const longDescription = `${r.description} WebAtlas included ${r.name} in ${cat ? cat.name : 'the directory'} because it offers a clear, practical use without a noisy experience. A solid pick for readers exploring ${cat ? cat.name.toLowerCase() : 'the web'} and related resources.`;
      await conn.execute(
        `INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,description,long_description,tags,is_new,featured,status,date_label,published_at,problems,notes)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE name=VALUES(name),domain=VALUES(domain),url=VALUES(url),category_id=VALUES(category_id),category_label=VALUES(category_label),type=VALUES(type),pricing=VALUES(pricing),description=VALUES(description),long_description=VALUES(long_description),tags=VALUES(tags),is_new=VALUES(is_new),featured=VALUES(featured),status=VALUES(status),date_label=VALUES(date_label),published_at=VALUES(published_at),problems=VALUES(problems),notes=VALUES(notes)`,
        [id, r.name, domain, r.url, r.category, cat ? cat.name : '', 'Website', r.pricing, r.description, longDescription, JSON.stringify(r.tags || []), isNew, featured, 'published', publishedAt, publishedAt, JSON.stringify(editorial.problems), JSON.stringify(editorial.notes)]
      );
      idsByCat[r.category]?.push(id);
    }

    for (let i = 0; i < cats.length; i += 1) {
      const c = cats[i];
      const ids = idsByCat[c.id] || [];
      if (!ids.length) continue;
      const cid = `collection-${c.id}`;
      const featured = i < 4 ? 1 : 0;
      await conn.execute(
        `INSERT INTO collections (id,title,description,image,featured,status,created_at)
         VALUES (?,?,?,?,?, 'published', NOW())
         ON DUPLICATE KEY UPDATE title=VALUES(title),description=VALUES(description),image=VALUES(image),featured=VALUES(featured),status=VALUES(status)`,
        [cid, `${c.name} Essentials`, c.description, c.image || null, featured]
      );
      for (let order = 0; order < ids.length; order += 1) {
        await conn.execute(
          'INSERT INTO collection_resources (collection_id,resource_id,sort_order) VALUES (?,?,?) ON DUPLICATE KEY UPDATE sort_order=VALUES(sort_order)',
          [cid, ids[order], order + 1]
        );
      }
    }

    await conn.commit();
    console.log(`Seeded ${cats.length} categories, ${resources.length} resources, ${cats.length} collections.`);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
    await pool.end();
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
