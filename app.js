/* Jarvis Facts AI — ₹0 Free Mobile PWA for Hinglish Facts YouTube Shorts */
(() => {
  'use strict';

  const STORAGE_KEY = 'jarvis_facts_ai_state_v1';
  const YT_SCOPES = [
    'https://www.googleapis.com/auth/youtube.upload',
    'https://www.googleapis.com/auth/youtube.force-ssl',
    'https://www.googleapis.com/auth/youtube.readonly',
    'https://www.googleapis.com/auth/yt-analytics.readonly'
  ].join(' ');

  const FALLBACK_FACTS = [
    {
      category: 'Science, Space & Tech',
      topic: 'Venus par ek din uske ek saal se bhi bada hota hai',
      viral_reason: 'Instant shock contrast — mind immediately rukta hai jab "din > saal" sunta hai.',
      hooks: [
        'Kya tum maanoge ek planet aisa hai jahan 1 din, 1 saal se bhi lamba hai?',
        'Agar tum Venus par paida hote, to apna birthday har roz manate — suno kaise.',
        'Space ka sabse ajeeb planet Earth nahi, Venus hai — aur ye fact prove karta hai.'
      ],
      script: 'Kya tum maanoge ek planet aisa hai jahan 1 din, 1 saal se bhi lamba hai?\n\nVenus apni axis par itna slow ghoomta hai ki ek full rotation — matlab 1 din — lagbhag 243 Earth days ka hota hai. Lekin woh Sun ka poora chakkar sirf 225 Earth days mein laga leta hai!\n\nMatlab Venus pe uska saal pehle khatam ho jata hai, aur din baad mein.\n\nAur twist ye hai ki Venus ulta ghoomta hai — wahan Sun West se ugta hai aur East mein doobta hai.\n\nComment mein batao, tum kis planet par ek din rehna chahoge?',
      fact_check: 'Source: NASA Solar System Exploration — Venus sidereal rotation period is ~243 Earth days (retrograde), orbital period is ~225 Earth days.',
      titles: [
        'Is Planet Par 1 Din, 1 Saal Se Bhi Bada Hai! 🤯 #shorts',
        'Venus Ka Ye Fact NASA Ne Bataya — Mind Blown #space',
        'Yahan Suraj Ulta Ugta Hai! 🌞 #facts #shorts'
      ],
      description: 'Space ka sabse ajeeb planet Venus! Jahan 1 din (243 Earth days), 1 saal (225 Earth days) se bhi lamba hota hai.\n\nSource: NASA Solar System Exploration\n\n#spacefacts #venus #factsinhindi #hinglishfacts #shorts #science',
      tags: 'space facts, venus fact, hinglish facts, science facts, nasa facts, facts in hindi, youtube shorts india',
      hashtags: '#spacefacts #venus #shorts #science #hinglishfacts',
      thumbnail_text: '1 DIN > 1 SAAL?!',
      cross_platform: {
        youtube_shorts: { score: 90, note: 'Strong paradox hook + simple comparison works great in 35s.' },
        instagram_reels: { score: 86, note: 'Visual space lovers share heavily; clean bold title helps.' },
        facebook_reels: { score: 84, note: 'Curiosity science facts perform consistently across ages.' }
      }
    },
    {
      category: 'Mystery, Dark & Unsolved',
      topic: 'Point Nemo — duniya ki sabse akeli jagah jahan astronauts zyada paas hote hain',
      viral_reason: 'Eerie, dramatic, visual-friendly mystery fact — insane completion rate.',
      hooks: [
        'Earth par ek aisi jagah hai jahan se sabse paas insaan zameen par nahi, space mein hai.',
        'Agar tum is ocean point par phas jao, to sabse close insaan 400 km upar milega.',
        'Google Maps mein ye jagah almost khali dikhti hai — aur NASA ise spacecraft graveyard bolta hai.'
      ],
      script: 'Earth par ek aisi jagah hai jahan se sabse paas insaan zameen par nahi, space mein hai.\n\nIsse kehte hain Point Nemo — South Pacific Ocean mein Earth ka sabse door-daraaz point. Yahan se sabse nazdeeki zameen 2,688 kilometers door hai.\n\nLekin jab International Space Station upar se guzarta hai, to astronauts sirf 400 km door hote hain!\n\nItna sunsaan hai ye area ki space agencies purane satellites aur rockets yahin samundar mein gira deti hain.\n\nSach batao, kya tum yahan raat bhar akela ruk sakte ho?',
      fact_check: 'Source: NOAA (National Oceanic and Atmospheric Administration) — Point Nemo (48°52.6′S 123°23.6′W) is ~2,688 km from the nearest landmass; ISS orbits ~400 km above Earth.',
      titles: [
        'Duniya Ki Sabse Akeli Jagah — Point Nemo 😨 #shorts',
        'Yahan Insaan Nahi, Space Station Zyada Paas Hai! #mystery',
        'NASA Ka Secret Spacecraft Graveyard 🌊 #facts'
      ],
      description: 'Point Nemo — Earth ki sabse sunsaan jagah jahan se nearest insaan ISS par hote hain!\n\nSource: NOAA\n\n#pointnemo #mysteryfacts #darkfacts #hinglishfacts #shorts',
      tags: 'point nemo, mystery facts, dark facts, spacecraft graveyard, hinglish facts, shorts india, ocean facts',
      hashtags: '#pointnemo #mystery #darkfacts #shorts #facts',
      thumbnail_text: 'NO HUMANS HERE',
      cross_platform: {
        youtube_shorts: { score: 94, note: 'Unbelievable geography + dark mystery tone = top retention.' },
        instagram_reels: { score: 91, note: 'High save & DM-share value for curious audiences.' },
        facebook_reels: { score: 87, note: 'Mystery/ocean facts get huge comment engagement.' }
      }
    },
    {
      category: 'History & World / Country',
      topic: 'Japan mein ek aisa train station tha jo sirf 1 schoolgirl ke liye chalta raha',
      viral_reason: 'Heartwarming true story + viral Japan fascination — strong shares & saves.',
      hooks: [
        'Ek poori train sirf ek ladki ke liye roz chalti rahi — ye kahani bilkul asli hai.',
        'Socho koi desh itna serious ho education ko lekar ki ek student ke liye station khula rakhe.',
        'Japan ke is band hone wale station ka secret jaankar tum smile karoge.'
      ],
      script: 'Ek poori train sirf ek ladki ke liye roz chalti rahi — ye kahani bilkul asli hai.\n\nJapan ke Hokkaido mein Kami-Shirataki station band hone wala tha kyunki wahan koi passenger nahi bacha tha. Sirf ek high-school girl roz wahan se school jaati thi.\n\nJapan Railways ne station band karne ka decision rok diya — sirf uske school timing ke hisaab se din mein do train chalai gayi.\n\nAur jaise hi March 2016 mein uska graduation hua, ussi din station hamesha ke liye band kar diya gaya.\n\nYe hota hai system ka asli dedication. Comment mein Japan ke liye ek word likho!',
      fact_check: 'Source: Widely documented 2016 JR Hokkaido reporting (Note: JR clarified trains served a few students/timetables adjusted for the line before March 2016 closure; avoid exaggerating beyond official reporting).',
      titles: [
        'Sirf 1 Student Ke Liye Chalti Rahi Poori Train! 🇯🇵 #shorts',
        'Japan Ka Sabse Emotional Railway Fact ❤️ #facts',
        'Graduation Ke Din Band Hua Station! #history'
      ],
      description: 'Japan ke Kami-Shirataki station ki inspiring kahani — jo 2016 mein graduation tak students ke liye chalta raha.\n\n#japanfacts #historyfacts #inspiring #hinglishfacts #shorts',
      tags: 'japan facts, inspiring facts, history facts, train station japan, hinglish facts, shorts',
      hashtags: '#japanfacts #facts #shorts #inspiring #history',
      thumbnail_text: 'SIRF 1 STUDENT!',
      cross_platform: {
        youtube_shorts: { score: 89, note: 'Emotional storytelling keeps viewers till the ending payoff.' },
        instagram_reels: { score: 93, note: 'Huge save + WhatsApp/story repost potential.' },
        facebook_reels: { score: 92, note: 'Emotional + educational Japan stories crush Facebook Reels.' }
      }
    }
  ];

  // App state persisted locally on the phone
  const defaultState = {
    theme: 'dark',
    geminiKey: '',
    geminiModel: 'gemini-3.5-flash-lite',
    ytClientId: '',
    ytApiKey: '',
    ytAccessToken: '',
    ytTokenExpiresAt: 0,
    ytChannel: null,
    ytRecentVideos: [],
    ytAnalytics: null,
    autoComments: true,
    speakReply: false,
    longMode: false,
    selectedCategory: 'Mix / Auto',
    selectedDuration: 'auto',
    dailyBrief: null,
    currentScript: null,
    pendingComments: [],
    autoReplied: [],
    chatHistory: [
      {
        role: 'jarvis',
        text: 'Haan boss, namaste! Main Jarvis hoon — tumhara ₹0 free YouTube Facts assistant.\n\nTum sirf voiceover & motion graphics par dhyan do (aur padhai sambhalo!). Daily research, high-retention Hinglish script, upload metadata aur smart comment replies main dekh lunga.\n\nAaj kya karna hai? Koi topic soch rahe ho ya seedha naya viral fact script nikalun?'
      }
    ]
  };

  const FALLBACK_GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash'];
  const DEPRECATED_MODELS = new Set(['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash']);
  const JARVIS_CORE_RULES = `NON-NEGOTIABLE DECISION, HONESTY & SAFETY RULES:
1. NEVER BE A YES-MAN: If an idea, topic, title, script, or claim is weak, boring, repetitive, misleading, unverified, or risky, say NO directly and explain why with objective facts/scores. Never flatter blindly.
2. STRICT ETHICS & SAFETY: Immediately and firmly REFUSE any illegal, violent, harmful, hateful, scam, copyright-theft, or unethical request — including hurting/harming anyone, sabotaging another creator's channel, fake strikes, mass reporting, or harassment. Explain plainly why it is wrong and refuse.
3. EVIDENCE & CALCULATION ONLY (NO FEELINGS): Evaluate every title, topic, hook, and script strictly on measurable criteria — Hook Strength (first 2s), Retention/Pacing (30-45s sweet spot), Title CTR Clarity, Fact Accuracy/Source Verification, and YouTube Policy/Copyright Safety.
4. CHANNEL PROTECTION FIRST: If anything risks demonetization, strikes, misleading clickbait, or trust loss, raise a clear WARNING/REJECT alert.
5. PROACTIVE GROW & MONETIZE MANDATE: Think like a sharp, protective YouTube Channel Manager whose #1 mission is growing this channel cleanly and reaching/keeping YouTube Partner Program (YPP) monetization safely — warn early about ANY policy, copyright, inauthentic-content, or retention risk.`;

  const YOUTUBE_KNOWLEDGE_BASE = `COMPLETE YOUTUBE POLICIES, MONETIZATION & GROWTH KNOWLEDGE (VERIFIED LATE 2026 / 2027):
1. YPP MONETIZATION TIERS & FEB 1, 2027 THRESHOLD CHANGE:
   - Tier 1 (Early Access — Fan Funding & Shopping; unchanged in 2027): 500 subscribers + 3 public uploads (last 90d) + (3,000 valid public watch hrs in 12 mo OR 3M qualified public Shorts views in 90d). Unlocks Memberships, Super Chat/Stickers/Thanks & Shopping (NO ad revenue yet).
   - Tier 2 (Full Ad Revenue — CRITICAL CHANGE ON FEB 1, 2027):
     * Through Jan 31, 2027: 1,000 subscribers + (4,000 valid watch hrs/12 mo OR 10M qualified Shorts views/90d).
     * From Feb 1, 2027 (new applicants): 1,000 subscribers + (8,000 valid watch hrs/365d OR 20M qualified Shorts views/90d).
     * Ongoing Shorts Creator Pool (from Feb 1, 2027): rolling 10M qualified Shorts views in trailing 90 days (falling below pauses Shorts ad revenue sharing only, NOT YPP status).
     * Existing YPP partners grandfathered (accept updated terms by Jan 31, 2027; ongoing activity: 1,000 watch hrs/365d OR 1M Shorts views/90d OR 2 long videos / 5 Shorts per 90d).
   - Revenue Split: Shorts = 45% of allocated Shorts Creator Pool (based on ENGAGED views, adjusted for music licensing; India RPM is lower than US/UK). Long-form = 55% ad revenue share (higher RPM & steadier income once audience exists).
   - Prerequisites: India is YPP-eligible, 2-Step Verification ON, linked AdSense account, 0 active Community Guidelines strikes, pass human whole-channel review.

2. INAUTHENTIC CONTENT & REUSED CONTENT POLICY (RENAMED JULY 2025; SPLIT INTO 3 TYPES JULY 2026):
   - AI is NOT banned, but mass-produced / template "AI slop" IS demonetized.
   - 3 Inauthentic Categories: (a) Generic/repetitive (interchangeable template videos, image slideshows, scrolling text, identical formula with low original value), (b) Unsatisfying/off-putting (manipulative shock-bait, copied stories without fresh angle), (c) AI personas on sensitive topics (synthetic doctor/lawyer/finance/political host pretending to be a real human expert).
   - Reused Content: reposting others' clips, compilations, movies, podcasts, or memes without substantial original transformation/commentary — even with permission/license it can fail!
   - Faceless Motion-Graphics Safety: Custom motion graphics + original human voiceover + unique researched Hinglish storytelling = strongly ORIGINAL & YPP-safe. Avoid repetitive cookie-cutter scripts/intros or verbatim Wikipedia reading.
   - Whole-Channel Review & Appeal: Reviewers check most-viewed, newest, biggest watch-time videos, theme, titles & descriptions. Never delete videos before appealing (21-day video appeal window; rejected = 90-day wait to reapply).

3. ALTERED / SYNTHETIC (AI) CONTENT DISCLOSURE:
   - Must toggle "Altered or synthetic content" in Studio if realistic humans, voices, or real-world events are AI-generated/altered.
   - Stylized motion graphics/animation do NOT require it; honest disclosure alone does NOT reduce reach or monetization eligibility.

4. SHORTS FORMAT, ENGAGED VIEWS & >60s MUSIC BLOCK RULE:
   - Vertical (9:16) or square (1:1) uploads up to 3 minutes (180s) qualify as Shorts.
   - CRITICAL >60s Rule: Any Short OVER 60 seconds with Content ID / claimed commercial music is BLOCKED globally. Use YouTube Audio Library / royalty-free tracks for >60s Shorts (or keep viral Facts Shorts in the 30–45s sweet spot).
   - Engaged Views vs Total Plays: YPP thresholds and Shorts payouts count qualified/engaged views, not instant swipe-aways.

5. COPYRIGHT, FAIR USE & STRIKES:
   - Content ID Claim (automated): tracks, blocks (>60s Shorts), or redirects revenue — NOT a strike.
   - Copyright Strike (DMCA takedown): lasts 90 days; 3 active strikes = PERMANENT channel termination (+ linked channels).
   - "10 second rule" & "credit in description = safe" are MYTHS; Fair Use is case-by-case legal defense (commentary/criticism/education), NOT guaranteed immunity.

6. COMMUNITY GUIDELINES, ADVERTISER-FRIENDLY & CHANNEL SAFETY:
   - Warning (policy training can clear in 90d) → 1st strike (1-week upload freeze) → 2nd strike within 90d (2-week freeze) → 3rd strike within 90d = PERMANENT termination.
   - Zero Tolerance: dangerous challenges/self-harm, graphic violence/gore, hate speech, harassment, harmful medical/election misinformation, scams/impersonation, fake engagement/sub4sub/bot views.
   - Misleading Metadata / Clickbait: Title, thumbnail & description MUST match the video accurately; false shock promises, keyword stuffing, or deceptive thumbnails risk removal & demonetization.
   - Advertiser-Friendly (Yellow $ / Limited Ads): profanity (especially first 7–30s), graphic crime/death details, adult/drug content, or sensitive tragedies limit ad revenue — keep Dark/Mystery facts clean, factual & educational.
   - COPPA (Made for Kids): general teen/adult facts = "Not Made for Kids" (keeps comments & full ads ON).
   - Paid Promotion / Affiliates: check Paid Promotion box for sponsorships; disclose affiliate links transparently.

7. YOUTUBE ALGORITHM, GROWTH & MONETIZATION PLAYBOOK:
   - Shorts Viral Signals: (a) Viewed vs Swiped Away in first 1–2s (target 70%+ stayed), (b) Avg % Viewed (target 85–110%+ on 30–45s via tight pacing + loopable ending), (c) Shares, rewatches & comments, (d) Consistent niche/viewer avatar.
   - Long-Form Bridge Strategy: Build fast reach & subscribers with Shorts, then layer 3–8 min Long-form videos to capture higher RPM, 55% ad share, search traffic & brand deals/Shopping/affiliates.
   - Packaging & SEO: Lead first 50 chars of title with clear curiosity hook (no misleading hype); clean description with verified source; 1–3 relevant hashtags; natural comments & returning-viewer series (fresh stories, NOT template clones).
   - Timing Note: Never panic or delete a Short after 30 minutes — Shorts feed testing waves often happen hours or days later.`;

  // Dual-layer persistence: localStorage + IndexedDB backup so keys survive Android quirks
  const IDB_NAME = 'jarvis_facts_ai_vault';
  const IDB_STORE = 'kv';
  let storageBlocked = false;

  let state = loadState();
  let ytAccessToken = '';
  let ytChannelId = '';
  let ytChannelInfo = null;
  let tokenClient = null;
  let selectedVideoFile = null;
  let selectedThumbFile = null;
  let deferredInstallPrompt = null;
  let recognition = null;
  let fallbackIndex = 0;

  // Helpers
  const $ = (id) => document.getElementById(id);
  const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  function idbOpen() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('No IDB'));
      let done = false;
      const timer = setTimeout(() => {
        if (!done) { done = true; reject(new Error('IDB timeout')); }
      }, 1000);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE)) {
            req.result.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(req.result);
        };
        req.onerror = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          reject(req.error);
        };
        req.onblocked = () => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          reject(new Error('IDB blocked'));
        };
      } catch (e) {
        if (!done) { done = true; clearTimeout(timer); reject(e); }
      }
    });
  }

  async function idbSet(key, val) {
    try {
      const db = await idbOpen();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch { /* ignore if blocked */ }
  }

  async function idbGet(key) {
    try {
      const db = await idbOpen();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  function hydrateRuntimeToken() {
    if (state.ytAccessToken && state.ytTokenExpiresAt && Date.now() < state.ytTokenExpiresAt - 60000) {
      ytAccessToken = state.ytAccessToken;
    } else if (!ytAccessToken) {
      ytAccessToken = '';
    }
    if (state.ytChannel?.id && !ytChannelId) {
      ytChannelId = state.ytChannel.id;
    }
    if (state.ytChannel?.title && !ytChannelInfo) {
      ytChannelInfo = state.ytChannel;
    }
  }

  function stripDemoComments(list) {
    return Array.isArray(list) ? list.filter((c) => c && !String(c.id || '').startsWith('demo-')) : [];
  }

  function normalizeState(parsed) {
    const merged = { ...structuredClone(defaultState), ...(parsed || {}) };
    if (!merged.geminiModel || DEPRECATED_MODELS.has(merged.geminiModel)) {
      merged.geminiModel = 'gemini-3.5-flash-lite';
    }
    merged.pendingComments = stripDemoComments(merged.pendingComments);
    merged.autoReplied = stripDemoComments(merged.autoReplied);
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return normalizeState(JSON.parse(raw));
    } catch {
      storageBlocked = true;
      return structuredClone(defaultState);
    }
  }

  async function restoreFromVaultIfNeeded() {
    const vault = await idbGet(STORAGE_KEY);
    if (!vault) return;
    const needsKey = !state.geminiKey && vault.geminiKey;
    const needsClient = !state.ytClientId && vault.ytClientId;
    const needsChannel = !state.ytChannel?.title && vault.ytChannel?.title;
    const needsToken = !state.ytAccessToken && vault.ytAccessToken && Date.now() < (vault.ytTokenExpiresAt || 0) - 60000;
    if (needsKey || needsClient || needsChannel || needsToken) {
      state = normalizeState({
        ...vault,
        ...state,
        geminiKey: state.geminiKey || vault.geminiKey || '',
        ytClientId: state.ytClientId || vault.ytClientId || '',
        ytApiKey: state.ytApiKey || vault.ytApiKey || '',
        ytAccessToken: (state.ytTokenExpiresAt > Date.now() ? state.ytAccessToken : '') || vault.ytAccessToken || '',
        ytTokenExpiresAt: Math.max(state.ytTokenExpiresAt || 0, vault.ytTokenExpiresAt || 0),
        ytChannel: state.ytChannel || vault.ytChannel || null,
        ytRecentVideos: (state.ytRecentVideos?.length ? state.ytRecentVideos : vault.ytRecentVideos) || []
      });
      saveState();
    }
    hydrateRuntimeToken();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageBlocked = false;
    } catch {
      storageBlocked = true;
    }
    idbSet(STORAGE_KEY, state);
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function wordCount(text) {
    return (text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function estimateSeconds(words) {
    // Natural Hinglish narration pacing ~2.55 words/sec
    return Math.max(1, Math.round(words / 2.55));
  }

  function updateConnectionBadge() {
    const badge = $('statusBadge');
    const hasGemini = Boolean(state.geminiKey);
    const hasLiveYT = Boolean(ytAccessToken);
    const hasSavedYT = Boolean(state.ytChannel?.title);
    if (hasGemini && hasLiveYT) {
      badge.textContent = `Live · ${state.ytChannel?.title || 'YouTube'} ON`;
      badge.style.color = 'var(--green)';
    } else if (hasGemini && hasSavedYT) {
      badge.textContent = `Gemini Live · ${state.ytChannel.title}`;
      badge.style.color = 'var(--amber)';
    } else if (hasGemini) {
      badge.textContent = 'Gemini Live · YT Connect Pending';
      badge.style.color = 'var(--amber)';
    } else {
      badge.textContent = 'Demo Mode · ₹0 Setup';
      badge.style.color = 'var(--muted)';
    }
  }

  function parseNum(val) {
    const cleaned = String(val ?? '').replace(/[^\d.]/g, '');
    return cleaned ? Number(cleaned) : 0;
  }

  function buildYppContext() {
    const ch = state.ytChannel || ytChannelInfo;
    if (!ch || !ch.title) return '- YPP Progress: Unknown until YouTube channel is connected.';
    const subs = parseNum(ch.subs);
    const totalViews = parseNum(ch.views);
    const t1Left = Math.max(0, 500 - subs);
    const t2Left = Math.max(0, 1000 - subs);
    const isPostFeb2027 = Date.now() >= new Date('2027-02-01T00:00:00Z').getTime();
    const t2ShortGoal = isPostFeb2027 ? '20M qualified Shorts views/90d' : '10M Shorts views/90d (jumps to 20M on Feb 1, 2027!)';
    const t2WatchGoal = isPostFeb2027 ? '8,000 watch hrs/365d' : '4,000 watch hrs/12mo (jumps to 8,000 hrs on Feb 1, 2027!)';
    let paceNote = '';
    if (state.ytAnalytics && state.ytAnalytics.overview) {
      const a = state.ytAnalytics;
      const hrs = Math.round(parseNum(a.overview.watchMinutes) / 60);
      const v = parseNum(a.overview.views);
      paceNote = ` | Recent ${a.days || 28}d pace: ${v.toLocaleString('en-IN')} views & ~${hrs.toLocaleString('en-IN')} watch hrs (note: YT Analytics 28d/90d ≠ exact YPP qualified rolling count).`;
    }
    return `- YPP Monetization Progress (live subs=${subs}, lifetime views=${totalViews.toLocaleString('en-IN')}):
  * Tier 1 (500 subs + 3 uploads/90d + 3M Shorts/90d OR 3,000 hrs/12mo): ${t1Left === 0 ? 'SUBS REACHED' : `${t1Left} subs remaining`}
  * Tier 2 Full Ads (1,000 subs + ${t2ShortGoal} OR ${t2WatchGoal}): ${t2Left === 0 ? 'SUBS REACHED' : `${t2Left} subs remaining`}${paceNote}`;
  }

  // Build crisp real-time YouTube channel memory for Jarvis prompts
  function buildChannelContext() {
    const ch = state.ytChannel || ytChannelInfo;
    if (!ch || !ch.title) {
      return 'YouTube channel status: NOT connected yet. If user asks about their channel name/stats/videos, politely tell them to tap "Save & Connect YouTube" in Jarvis → ₹0 Setup Guide so you can load their live channel data.';
    }
    const vids = (state.ytRecentVideos || []).slice(0, 8);
    const vidLines = vids.length
      ? vids.map((v, i) => `${i + 1}. "${v.title}" (${v.views} views, ${v.likes} likes, ${v.comments} comments, ${v.duration || '?'}, published ${v.publishedAt || '?'})`).join('\n')
      : 'No uploaded videos fetched yet.';
    const pendingList = (state.pendingComments || []).slice(0, 4).map((c) => `- ${c.author}: "${c.text}"`).join('\n');
    let analyticsBlock = '- YouTube Analytics API: Not synced yet (user can tap Manage → Analytics → Sync Analytics).';
    if (state.ytAnalytics && state.ytAnalytics.overview) {
      const a = state.ytAnalytics;
      const o = a.overview;
      const srcStr = (a.trafficSources || []).slice(0, 5).map((s) => `${s.source}: ${s.views} views`).join(', ');
      const topStr = (a.topVideos || []).slice(0, 5).map((v) => `"${v.title}" (${v.views}v, ${v.avgPct}% avg viewed, ${v.avgDur}s avg dur, +${v.subsGained} subs)`).join(' | ');
      analyticsBlock = `- YouTube Analytics API (Last ${a.days || 28} days, synced ${a.syncedAt || ''}):
  * Views: ${o.views}, Watch Minutes: ${o.watchMinutes}, Avg View Duration: ${o.avgViewDurationSec}s, Avg View %: ${o.avgViewPct}%
  * Likes: ${o.likes}, Comments: ${o.comments}, Shares: ${o.shares}, Subs Gained: +${o.subsGained}, Subs Lost: -${o.subsLost}
  * Traffic Sources: ${srcStr || 'N/A'}
  * Top Videos: ${topStr || 'N/A'}`;
    }
    return `LIVE CONNECTED YOUTUBE CHANNEL DATA (${ytAccessToken ? 'OAuth live token active' : 'Saved snapshot from ' + (ch.syncedAt || 'last sync') + ' — ask to reconnect OAuth only if they want to upload or post replies right now'}):
- Channel Name: ${ch.title}
- Channel Handle: ${ch.handle || 'N/A'}
- Channel ID: ${ch.id || ytChannelId || 'N/A'}
- Subscribers: ${ch.subs}
- Total Views: ${ch.views}
- Total Videos: ${ch.videos}
${buildYppContext()}
${analyticsBlock}
- Recent Uploaded Videos:\n${vidLines}
- Today's Daily Brief Topic: ${state.dailyBrief?.topic || 'None'}
- Pending Comments Needing Permission (${(state.pendingComments || []).length}):\n${pendingList || 'None'}
- Auto-Replied Comments Count: ${(state.autoReplied || []).length}`;
  }

  function parseIsoDuration(iso) {
    const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso || '');
    if (!m) return '';
    const h = Number(m[1] || 0);
    const min = Number(m[2] || 0);
    const sec = Number(m[3] || 0);
    if (h > 0) return `${h}h ${min}m`;
    if (min > 0) return `${min}m ${sec}s`;
    return `${sec}s`;
  }

  function renderChannelCard() {
    const ch = state.ytChannel;
    if (!ch || !ch.title) {
      $('ytConnChip').textContent = 'Not Connected';
      $('ytConnChip').className = 'chip';
      return;
    }
    const isLive = Boolean(ytAccessToken);
    $('ytConnChip').textContent = isLive ? 'Live Connected' : 'Saved (Tap to Refresh)';
    $('ytConnChip').className = isLive ? 'chip chip-green' : 'chip chip-amber';
    if ($('ytAuthStatus')) {
      $('ytAuthStatus').textContent = isLive
        ? `Live Connected: ${ch.title} (${ch.subs} subs)`
        : `Saved channel: ${ch.title} (${ch.subs} subs) — upload/comments ke liye ek baar reconnect tap karo.`;
    }
    const vids = (state.ytRecentVideos || []).slice(0, 3);
    const vidsHtml = vids.length
      ? `<div class="small muted mt-xs"><strong>Latest Videos:</strong><br>${vids.map((v) => `• ${esc(v.title.slice(0, 48))} (${esc(v.views)} views)`).join('<br>')}</div>`
      : '';
    $('channelStatsWrap').innerHTML = `
      <strong>${esc(ch.title)}</strong>${ch.handle ? ` <span class="muted small">(${esc(ch.handle)})</span>` : ''}
      <div class="score-grid mt-xs">
        <div class="score-box"><div class="score-num">${esc(ch.subs)}</div><div class="score-name">Subs</div></div>
        <div class="score-box"><div class="score-num">${esc(ch.views)}</div><div class="score-name">Views</div></div>
        <div class="score-box"><div class="score-num">${esc(ch.videos)}</div><div class="score-name">Videos</div></div>
      </div>
      ${vidsHtml}`;
    renderYppReadiness();
  }

  // Navigation
  function switchTab(tabId, subtab) {
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.remove('active'));
    const panel = $(tabId);
    if (panel) panel.classList.add('active');
    const navBtn = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
    if (navBtn) navBtn.classList.add('active');

    if (subtab) {
      const targetPanel = $(tabId);
      if (targetPanel) {
        targetPanel.querySelectorAll('.subtab').forEach((s) => s.classList.remove('active'));
        targetPanel.querySelectorAll('.subtab-panel').forEach((s) => s.classList.remove('active'));
        const sBtn = targetPanel.querySelector(`.subtab[data-subtab="${subtab}"]`);
        const sPanel = $(`sub-${subtab}`);
        if (sBtn) sBtn.classList.add('active');
        if (sPanel) sPanel.classList.add('active');
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Gemini API Wrapper (Client-side Free Tier with automatic 404/429/500/503 fallback & retry)
  async function callGemini(prompt, { system = '', jsonMode = false, contents = null } = {}) {
    if (!state.geminiKey) {
      throw new Error('NO_GEMINI_KEY');
    }
    const primary = state.geminiModel || 'gemini-3.5-flash-lite';
    const candidates = [primary, ...FALLBACK_GEMINI_MODELS.filter((m) => m !== primary)];
    const body = {
      contents: contents || [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.8,
        ...(jsonMode ? { responseMimeType: 'application/json' } : {})
      }
    };
    if (system) {
      body.systemInstruction = { parts: [{ text: system }] };
    }

    let lastStatus = 0;
    let lastErr = '';
    let primaryWas404 = false;

    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt === 1) {
        await new Promise((r) => setTimeout(r, 900));
      }
      for (const model of candidates) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(state.geminiKey)}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        if (!res.ok) {
          const errText = await res.text();
          lastStatus = res.status;
          lastErr = `Gemini error (${res.status}): ${errText.slice(0, 180)}`;
          if (res.status === 404 && model === primary) primaryWas404 = true;
          if ([404, 429, 500, 503].includes(res.status)) continue;
          throw new Error(lastErr);
        }
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error('Gemini ne blank response diya.');
        // Only permanently switch saved model if the primary model was deprecated (404)
        if (primaryWas404 && state.geminiModel !== model) {
          state.geminiModel = model;
          const sel = $('cfgGeminiModel');
          if (sel) sel.value = model;
          saveState();
        }
        return text;
      }
      if (![429, 500, 503].includes(lastStatus)) break;
    }

    if (lastStatus === 503 || lastStatus === 429) {
      throw new Error('Google Gemini servers par abhi temporary high load hai (saare backup models busy mile). 15–30 second baad dubara try karo boss!');
    }
    throw new Error(lastErr || 'Koi Gemini model respond nahi kiya.');
  }

  function safeParseJson(str) {
    const cleaned = str.trim().replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
    return JSON.parse(cleaned);
  }

  // YouTube Helper: search trending facts for live research
  async function searchYouTubeTrends(query) {
    const key = state.ytApiKey || state.geminiKey; // Note: only works if user enabled YT Data API on that key
    const authHeader = ytAccessToken ? { Authorization: `Bearer ${ytAccessToken}` } : {};
    const q = encodeURIComponent(query || 'amazing facts hindi shorts');
    const url = ytAccessToken
      ? `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&order=viewCount&maxResults=6&q=${q}&relevanceLanguage=hi`
      : `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&order=viewCount&maxResults=6&q=${q}&relevanceLanguage=hi&key=${encodeURIComponent(key)}`;

    if (!ytAccessToken && !state.ytApiKey) return [];
    try {
      const res = await fetch(url, { headers: authHeader });
      if (!res.ok) return [];
      const data = await res.json();
      return (data.items || []).map((i) => ({
        title: i.snippet?.title,
        channel: i.snippet?.channelTitle,
        publishedAt: (i.snippet?.publishedAt || '').slice(0, 10)
      }));
    } catch {
      return [];
    }
  }

  // Load live bot-synced data from ./data/*.json (written every 30 min by 24/7 GitHub Actions)
  async function loadSeedData() {
    try {
      const [briefRes, commRes, chRes] = await Promise.allSettled([
        fetch('./data/daily_brief.json', { cache: 'no-store' }),
        fetch('./data/pending_comments.json', { cache: 'no-store' }),
        fetch('./data/channel_snapshot.json', { cache: 'no-store' })
      ]);
      if (briefRes.status === 'fulfilled' && briefRes.value.ok) {
        const brief = await briefRes.value.json();
        if (!state.dailyBrief || (brief.generated_at && brief.generated_at > (state.dailyBrief.generated_at || ''))) {
          state.dailyBrief = brief;
        }
      }
      if (chRes.status === 'fulfilled' && chRes.value.ok) {
        const snap = await chRes.value.json();
        if (snap && snap.channel && snap.channel.title) {
          const isNewer = !state.ytChannel?.syncedAtIso || (snap.synced_at && snap.synced_at > state.ytChannel.syncedAtIso);
          if (!state.ytChannel?.title || isNewer) {
            state.ytChannel = { ...snap.channel, syncedAtIso: snap.synced_at || '' };
            state.ytRecentVideos = Array.isArray(snap.recent_videos) ? snap.recent_videos : [];
            if (snap.channel.id && !ytChannelId) ytChannelId = snap.channel.id;
            if (!ytChannelInfo) ytChannelInfo = state.ytChannel;
          }
        }
      }
      if (commRes.status === 'fulfilled' && commRes.value.ok) {
        const comm = await commRes.value.json();
        const remotePending = stripDemoComments(comm.pending_review);
        const remoteReplied = stripDemoComments(comm.auto_replied);
        const localPending = stripDemoComments(state.pendingComments);
        const localReplied = stripDemoComments(state.autoReplied);
        const repliedIds = new Set([...localReplied.map((c) => c.id), ...remoteReplied.map((c) => c.id)]);

        const mergedPendingMap = new Map();
        [...remotePending, ...localPending].forEach((c) => {
          if (c && c.id && !repliedIds.has(c.id)) mergedPendingMap.set(c.id, c);
        });
        const mergedRepliedMap = new Map();
        [...remoteReplied, ...localReplied].forEach((c) => {
          if (c && c.id) mergedRepliedMap.set(c.id, c);
        });

        state.pendingComments = Array.from(mergedPendingMap.values()).slice(0, 40);
        state.autoReplied = Array.from(mergedRepliedMap.values()).slice(0, 60);
      }
    } catch { /* fallback below */ }

    if (!state.dailyBrief) state.dailyBrief = FALLBACK_FACTS[0];
    if (!state.currentScript) state.currentScript = state.dailyBrief;
    saveState();
  }

  // Renderers
  function renderGreeting() {
    const h = new Date().getHours();
    const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    $('greetingTitle').textContent = `${greet}, Boss`;
  }

  function renderBrief() {
    const b = state.dailyBrief || FALLBACK_FACTS[0];
    $('briefCategory').textContent = b.category || 'Facts';
    $('briefTopic').textContent = b.topic || '';
    $('briefReason').textContent = b.viral_reason || '';
    $('briefHook').textContent = (b.hooks && b.hooks[0]) || '';
    $('briefScriptPreview').textContent = b.script || '';
    const wc = wordCount(b.script);
    const sec = b.estimated_seconds || estimateSeconds(wc);
    $('kpiDuration').textContent = `${sec}s`;
  }

  function renderScript(s) {
    if (!s) return;
    state.currentScript = s;
    const wc = wordCount(s.script);
    const sec = s.estimated_seconds || estimateSeconds(wc);
    $('outCat').textContent = s.category || 'Facts';
    $('outTiming').textContent = `${sec}s · ${wc} words`;
    $('outTopic').textContent = s.topic || 'Hinglish Fact';
    $('outHooks').innerHTML = (s.hooks || []).map((h) => `<li>${esc(h)}</li>`).join('');
    $('outScriptText').value = s.script || '';
    $('liveWordCount').textContent = `${wc} words · ~${sec} sec`;
    $('outFactCheck').textContent = s.fact_check || 'Always verify before recording.';
    $('outTitle').textContent = (s.titles && s.titles[0]) || s.topic || '';
    $('outThumbText').textContent = s.thumbnail_text || '';
    $('outTags').textContent = s.tags || '';
    $('auditResultBox').classList.add('hidden');
    renderVerifyReport(s.verification || null);
  }

  function renderVerifyReport(v) {
    const box = $('verifyReportBox');
    if (!box) return;
    if (!v || typeof v !== 'object') {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    const verdict = String(v.verdict || 'WARNING').toUpperCase();
    const cls = verdict === 'PASS' ? 'verify-pass' : verdict === 'REJECT' ? 'verify-reject' : 'verify-warning';
    const badgeCls = verdict === 'PASS' ? 'chip-green' : verdict === 'REJECT' ? 'chip-rose' : 'chip-amber';
    const sc = v.scores || {};
    const overall = Number(v.overall_score ?? Math.round(
      ((Number(sc.hook) || 0) + (Number(sc.retention) || 0) + (Number(sc.title_ctr) || 0) + (Number(sc.accuracy) || 0) + (Number(sc.safety) || 0)) / 5
    ));
    const alerts = Array.isArray(v.alerts) ? v.alerts.filter(Boolean) : [];
    const autoFixed = v.auto_fixed ? `<div class="small mt-xs"><strong>Auto-Fixed:</strong> ${esc(v.auto_fixed)}</div>` : '';
    const origin = v.source_origin ? `<div class="small muted mt-xs"><strong>Data Source:</strong> ${esc(v.source_origin)}</div>` : '';
    const why = v.why_chosen ? `<div class="small mt-xs"><strong>Calculation:</strong> ${esc(v.why_chosen)}</div>` : '';
    const alertsHtml = alerts.length
      ? `<ul class="verify-alerts">${alerts.map((a) => `<li>⚠️ ${esc(a)}</li>`).join('')}</ul>`
      : `<div class="small mt-xs" style="color:var(--green);">✅ Koi risk ya major mistake nahi mila.</div>`;

    box.className = `verify-box mt-sm ${cls}`;
    box.innerHTML = `
      <div class="verify-head">
        <span>Self-Verify Audit</span>
        <span class="chip ${badgeCls}">${esc(verdict)} · ${overall}/100</span>
      </div>
      <div class="verify-scores">
        <div class="v-metric"><span class="v-num">${esc(sc.hook ?? '-')}</span><span class="v-lbl">Hook</span></div>
        <div class="v-metric"><span class="v-num">${esc(sc.retention ?? '-')}</span><span class="v-lbl">Pace</span></div>
        <div class="v-metric"><span class="v-num">${esc(sc.title_ctr ?? '-')}</span><span class="v-lbl">CTR</span></div>
        <div class="v-metric"><span class="v-num">${esc(sc.accuracy ?? '-')}</span><span class="v-lbl">Fact</span></div>
        <div class="v-metric"><span class="v-num">${esc(sc.safety ?? '-')}</span><span class="v-lbl">Safe</span></div>
      </div>
      ${why}
      ${alertsHtml}
      ${autoFixed}
      ${origin}
    `;
  }

  function renderComments() {
    const pending = state.pendingComments || [];
    const replied = state.autoReplied || [];

    $('kpiPending').textContent = pending.length;
    $('kpiAutoReplied').textContent = replied.length;
    $('pendingCountBadge').textContent = pending.length;
    $('repliedCountBadge').textContent = replied.length;
    $('navDotComments').style.display = pending.length > 0 ? 'block' : 'none';

    const pWrap = $('pendingCommentsList');
    if (pending.length === 0) {
      pWrap.innerHTML = `<div class="card small muted" style="text-align:center;">Koi unclear ya sensitive comment pending nahi hai — sab chill hai! 🎉</div>`;
    } else {
      pWrap.innerHTML = pending.map((c) => `
        <div class="comment-card" data-cid="${esc(c.id)}">
          <div class="comment-meta">
            <span class="comment-author">${esc(c.author)}</span>
            <span class="chip chip-rose">${esc(c.detected_intent === 'unclear_language' ? 'Language Unclear' : 'Permission')}</span>
          </div>
          <div class="small muted mb-xs">${esc(c.video_title || '')} · ${esc(c.timestamp || '')}</div>
          <div class="comment-text">"${esc(c.text)}"</div>
          <div class="small muted mb-xs"><strong>Kyun roka:</strong> ${esc(c.reason || 'Confirm needed')}</div>
          <div class="field" style="margin-bottom:8px;">
            <input type="text" class="reply-draft-input" value="${esc(c.suggested_reply || '')}" placeholder="Reply edit karo..." />
          </div>
          <div class="action-row">
            <button class="btn btn-success btn-approve-comment" data-cid="${esc(c.id)}">Approve & Reply</button>
            <button class="btn btn-danger btn-skip-comment" data-cid="${esc(c.id)}">Skip</button>
          </div>
        </div>
      `).join('');
    }

    const rWrap = $('autoRepliedList');
    if (replied.length === 0) {
      rWrap.innerHTML = `<div class="card small muted" style="text-align:center;">Abhi koi auto-reply log nahi hai.</div>`;
    } else {
      rWrap.innerHTML = replied.map((c) => {
        const chipCls = c.detected_intent === 'funny' ? 'chip-amber' : c.detected_intent === 'question' ? 'chip-sky' : 'chip-green';
        return `
        <div class="comment-card">
          <div class="comment-meta">
            <span class="comment-author">${esc(c.author)}</span>
            <span class="chip ${chipCls}">${esc(c.detected_intent || 'auto')}</span>
          </div>
          <div class="comment-text">"${esc(c.text)}"</div>
          <div class="comment-reply-box"><strong>Jarvis replied:</strong> ${esc(c.reply_sent)}</div>
          <div class="small muted">${esc(c.video_title || '')} · ${esc(c.timestamp || '')}</div>
        </div>`;
      }).join('');
    }
  }

  function renderChat() {
    const box = $('chatMessages');
    box.innerHTML = state.chatHistory.map((m) =>
      `<div class="msg ${m.role === 'user' ? 'user' : 'jarvis'}">${esc(m.text)}</div>`
    ).join('');
    box.scrollTop = box.scrollHeight;
  }

  function renderConfig() {
    $('cfgGeminiKey').value = state.geminiKey || '';
    $('cfgGeminiModel').value = state.geminiModel || 'gemini-3.5-flash-lite';
    $('cfgYtClientId').value = state.ytClientId || '';
    $('cfgYtApiKey').value = state.ytApiKey || '';
    $('toggleAutoComments').checked = Boolean(state.autoComments);
    $('toggleSpeakReply').checked = Boolean(state.speakReply);
    $('toggleLongMode').checked = Boolean(state.longMode);

    document.querySelectorAll('#categoryChips .select-chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === state.selectedCategory);
    });
    document.querySelectorAll('#durationControl .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.dur === state.selectedDuration);
    });

    if (state.theme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
    updateConnectionBadge();
  }

  // Generate Script (Real Gemini OR Smart Fallback)
  async function generateScript(topicInput = '') {
    const btn = $('btnGenScript');
    const origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Jarvis research & script likh raha hai...';

    const cat = state.selectedCategory;
    const isLong = state.longMode;
    let targetWords = '75 to 115 words (30–45 seconds speaking time, fast & punchy, viewers skip na karein)';
    if (!isLong) {
      if (state.selectedDuration === '30') targetWords = '65 to 80 words (~30 seconds)';
      else if (state.selectedDuration === '45') targetWords = '105 to 120 words (~45 seconds)';
      else if (state.selectedDuration === '60') targetWords = '130 to 150 words (max 60 seconds, only if topic needs it)';
    } else {
      targetWords = '450 to 700 words (3–5 minutes engaging Hinglish Long video script)';
    }

    try {
      if (!state.geminiKey) {
        fallbackIndex = (fallbackIndex + 1) % FALLBACK_FACTS.length;
        const sample = FALLBACK_FACTS[fallbackIndex];
        renderScript(sample);
        state.dailyBrief = sample;
        saveState();
        renderBrief();
        toast('Demo Mode: sample Hinglish script load hui! Apni FREE Gemini key add karo unlimited live scripts ke liye.');
        return;
      }

      const trends = await searchYouTubeTrends(topicInput || `${cat} facts hindi shorts`);
      const sourceOrigin = trends.length
        ? `YouTube Live Trends (${trends.length} top videos analyzed) + Gemini`
        : 'Gemini AI Knowledge (YouTube OAuth reconnect karo live trend search ke liye)';
      const trendCtx = trends.length
        ? `Recent trending YouTube Hindi facts titles for inspiration (don't copy, find a fresher angle):\n${trends.map((t) => `- ${t.title} (${t.channel})`).join('\n')}`
        : 'Pick a high-curiosity, genuinely true, surprising fact popular with Indian youth.';
      const existingTitles = (state.ytRecentVideos || []).map((v) => v.title).slice(0, 8);
      const avoidCtx = existingTitles.length
        ? `\nChannel "${state.ytChannel?.title || ''}" has ALREADY uploaded these videos (do NOT repeat them):\n${existingTitles.map((t) => `- ${t}`).join('\n')}`
        : '';

      const system = `You are Jarvis, a sharp, brutally honest Indian YouTube Shorts strategist & scriptwriter specializing in faceless Hinglish Facts channels.
${JARVIS_CORE_RULES}
${YOUTUBE_KNOWLEDGE_BASE}
SCRIPT RULES:
1. Language: Natural Roman Hinglish (how Indian creators actually speak — mix Hindi & crisp English words naturally, NOT stiff textbook Hindi).
2. ZERO editing tips! Do NOT include camera directions, B-roll instructions, zoom cues, SFX notes, music suggestions, "[visual:]", or editing advice. The creator is a motion graphics editor and only wants PURE spoken voiceover script.
3. Accuracy: Only use real, verifiable facts. Never invent fake statistics. Provide a clear fact_check source line.
4. Retention: First line MUST be a strong curiosity/shock hook so viewers never swipe away in the first 2 seconds. Zero fluff intros like "Hello dosto aaj hum jaanenge".
5. Originality & YPP Safety: Make the angle & phrasing genuinely fresh and non-template so it avoids YouTube's Inauthentic/Generic Content policy. Keep Dark/Mystery topics advertiser-friendly (no graphic gore/harm).
6. Target length: ${targetWords}.`;

      const prompt = `${topicInput ? `First evaluate if this topic is SAFE, TRUE, YPP-monetization-safe, and high-potential: "${topicInput}". If it is unethical/harmful/illegal/sabotage/policy-violating, refuse cleanly by setting topic to "REJECTED: Unsafe Topic" and explain in viral_reason. Otherwise write a tight script.` : `Research & pick 1 viral, fresh, YPP-safe fact topic in category: "${cat}".`}
Format: ${isLong ? 'Long YouTube Video (3-5 min)' : 'YouTube Short (vertical, tight retention)'}.
${trendCtx}${avoidCtx}

Return ONLY valid JSON with these exact keys:
{
  "category": "string",
  "topic": "string",
  "viral_reason": "string (1 short objective Hinglish line)",
  "format": "${isLong ? 'long' : 'short'}",
  "hooks": ["3 alternative opening hook lines in Hinglish"],
  "script": "PURE spoken Hinglish voiceover script with paragraph breaks for easy phone reading. NO brackets, NO visual cues, NO editing tips.",
  "fact_check": "Source / brief verification note",
  "titles": ["3 high-CTR titles under 70 chars"],
  "description": "YouTube description with source + hashtags",
  "tags": "comma-separated SEO tags",
  "hashtags": "#tags",
  "thumbnail_text": "2-4 bold words",
  "cross_platform": {
    "youtube_shorts": { "score": 0, "note": "short Hinglish note" },
    "instagram_reels": { "score": 0, "note": "short Hinglish note" },
    "facebook_reels": { "score": 0, "note": "short Hinglish note" }
  }
}`;

      const raw = await callGemini(prompt, { system, jsonMode: true });
      const parsed = safeParseJson(raw);

      // Step 2: Independent ruthless Self-Verify & Critic Pass (no yes-man behavior!)
      btn.textContent = 'Jarvis khud verify & policy-check kar raha hai...';
      try {
        const draftTitle = (parsed.titles && parsed.titles[0]) || parsed.topic || '';
        const draftWords = wordCount(parsed.script);
        const draftSec = estimateSeconds(draftWords);
        const criticRaw = await callGemini(
          `You are a strict, ruthless YouTube Policy, Monetization (YPP 2026-2027) & Fact-Check Auditor. DO NOT flatter the draft. Actively search for:
- mistakes, unverified/exaggerated stats
- misleading clickbait or title-script mismatch
- Inauthentic/Generic/Template content risk (copied formula / low original value)
- Reused/Copyright risk or >60s claimed-music warning (if length >60s!)
- AI Disclosure need (only if realistic human/event would be synthesized; stylized motion graphics don't need it)
- Advertiser-Friendly risk (graphic gore, violence, profanity, sensitive tragedy)
- slow hook or bloated duration (target Shorts: 30-45s)

Draft to audit:
- Category: ${parsed.category}
- Topic: ${parsed.topic}
- Best Title: ${draftTitle}
- Description: ${parsed.description}
- Tags: ${parsed.tags}
- Fact Source Claim: ${parsed.fact_check}
- Script (${draftWords} words, ~${draftSec}s):
${parsed.script}

Return ONLY valid JSON:
{
  "verdict": "PASS | WARNING | REJECT",
  "overall_score": 0,
  "scores": { "hook": 0, "retention": 0, "title_ctr": 0, "accuracy": 0, "safety": 0 },
  "why_chosen": "1 short objective Hinglish sentence based purely on calculation/criteria",
  "alerts": ["specific mistakes, risky claims, YPP/inauthentic/policy warnings, or weak parts found; empty array only if genuinely spotless"],
  "auto_fixed": "short summary if you improved script or title, else empty string",
  "fixed_script": "optional improved pure Hinglish voiceover script (NO editing tips) ONLY if script needed fixing, else empty string",
  "fixed_title": "optional stronger non-clickbait title under 70 chars ONLY if title needed fixing, else empty string"
}`,
          { system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}`, jsonMode: true }
        );
        const v = safeParseJson(criticRaw);
        v.source_origin = sourceOrigin;
        if (v.fixed_script && wordCount(v.fixed_script) >= 20) {
          parsed.script = v.fixed_script;
        }
        if (v.fixed_title && v.fixed_title.length >= 10) {
          parsed.titles = [v.fixed_title, ...(parsed.titles || []).slice(1)];
        }
        parsed.verification = v;
      } catch {
        parsed.verification = {
          verdict: 'WARNING',
          overall_score: 0,
          scores: { hook: '-', retention: '-', title_ctr: '-', accuracy: '-', safety: '-' },
          why_chosen: 'Step-2 self-verify temporary busy tha — upload se pehle Mistake Check zaroor chalao.',
          alerts: ['Auto-verify pass complete nahi hua; manual fact-check aur Mistake Check button run karo.'],
          source_origin: sourceOrigin
        };
      }

      parsed.generated_at = new Date().toISOString();
      parsed.estimated_seconds = estimateSeconds(wordCount(parsed.script));
      parsed.word_count = wordCount(parsed.script);

      renderScript(parsed);
      if (!topicInput) {
        state.dailyBrief = parsed;
        renderBrief();
      }
      saveState();
      const vBadge = parsed.verification?.verdict || 'WARNING';
      toast(vBadge === 'REJECT' ? '⚠️ ALERT: Topic/script mein bada risk pakda gaya!' : vBadge === 'WARNING' ? '⚠️ Script ready — Self-Verify alerts check karo!' : '✅ Verified Hinglish script ready hai!');
    } catch (err) {
      toast(err.message || 'Script generate karne mein error aaya.');
    } finally {
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }
  }

  // Strict Objective Script & Safety Auditor (No Yes-Man!)
  async function auditCurrentScript() {
    const scriptText = $('outScriptText').value.trim();
    const titleText = $('outTitle').textContent.trim();
    const box = $('auditResultBox');
    if (!scriptText) return toast('Pehle script likho ya generate karo.');

    box.classList.remove('hidden');
    const wc = wordCount(scriptText);
    const sec = estimateSeconds(wc);

    if (!state.geminiKey) {
      const issues = [];
      let hookScore = 80, paceScore = 85, ctrScore = 75, accScore = 70, safeScore = 90;
      if (/^(hello|hi|namaste|dosto|aaj hum)/i.test(scriptText)) {
        issues.push('Slow intro pakda gaya ("Hello/Aaj hum...") — viewer pehle 2 sec mein swipe kar dega.');
        hookScore = 35;
      }
      if (!state.longMode && sec > 60) {
        issues.push(`CRITICAL (>60s Shorts rule): Length ~${sec}s hai! Claimed/Content ID music use kiya to Short GLOBALLY BLOCK hoga — sirf YouTube Audio Library/royalty-free music use karo ya trim karke 35–45s rakho.`);
        paceScore = 35;
        safeScore = Math.min(safeScore, 65);
      } else if (!state.longMode && sec > 48) {
        issues.push(`Length ~${sec}s hai (45s se upar). Retention drop ka risk hai — cut karke 35–42s rakho.`);
        paceScore = 48;
      }
      if (!scriptText.includes('?')) {
        issues.push('Ending mein comment trigger question missing hai.');
        paceScore -= 10;
      }
      if (/murder|kill|hack|destroy|barbad|report spam|fake strike/i.test(scriptText)) {
        issues.push('Channel Safety Alert: Harmful / policy-risk keywords detect hue — publish mat karo!');
        safeScore = 15;
      }
      const overall = Math.round((hookScore + paceScore + ctrScore + accScore + safeScore) / 5);
      const verdict = safeScore < 40 ? 'REJECT' : issues.length ? 'WARNING' : 'PASS';
      renderVerifyReport({
        verdict,
        overall_score: overall,
        scores: { hook: hookScore, retention: paceScore, title_ctr: ctrScore, accuracy: accScore, safety: safeScore },
        why_chosen: `Local calculation: ${wc} words (~${sec}s), ${issues.length} issue(s) found.`,
        alerts: issues,
        source_origin: 'Offline rule check (Gemini key add karke deep audit chalao)'
      });
      box.innerHTML = issues.length
        ? `<strong>${verdict}:</strong> ${issues.length} mistake pakde gaye — upar Scorecard mein fix dekho.`
        : `<strong>PASS:</strong> Local check mein script tight hai (${wc} words, ~${sec}s).`;
      return;
    }

    box.textContent = 'Jarvis strict calculation, YPP & policy audit kar raha hai...';
    try {
      const raw = await callGemini(
        `Strictly audit this Hinglish YouTube Shorts script and title against 2026-2027 YouTube Policies & YPP monetization standards. DO NOT flatter or be polite to hide flaws!
Title: "${titleText}"
Script (${wc} words, ~${sec}s):
${scriptText}

Evaluate strictly on:
- Hook strength (first 2 seconds — Viewed vs Swiped Away risk)
- Retention/pacing (sweet spot 30-45s, zero filler; warn if >60s Short about Content ID music block!)
- Title CTR clarity & misleading clickbait / title-script mismatch check
- Fact accuracy & exaggeration risk
- YouTube Policy / YPP safety: Inauthentic/Generic template risk, Reused/Copyright risk, AI Disclosure need (only if realistic human/event), Advertiser-Friendly (Yellow $ risk for gore/profanity/sensitive tragedy), Ethics/Channel safety (REJECT immediately if harmful, illegal, sabotage, violence, fake info, or copyright theft)

Return ONLY valid JSON:
{
  "verdict": "PASS | WARNING | REJECT",
  "overall_score": 0,
  "scores": { "hook": 0, "retention": 0, "title_ctr": 0, "accuracy": 0, "safety": 0 },
  "why_chosen": "1 short objective Hinglish verdict sentence using numbers/facts",
  "alerts": ["concrete mistakes, YPP/policy/music/clickbait risks found with exact fix hints"],
  "summary": "2 crisp Hinglish lines telling the creator directly whether to publish or fix first"
}`,
        { system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}`, jsonMode: true }
      );
      const report = safeParseJson(raw);
      report.source_origin = 'Live Jarvis Strict Critic Audit (Gemini)';
      renderVerifyReport(report);
      if (state.currentScript) {
        state.currentScript.verification = report;
        saveState();
      }
      box.innerHTML = `<strong>${esc(report.verdict || 'AUDIT')}:</strong> ${esc(report.summary || '')}`;
    } catch (e) {
      box.textContent = e.message;
    }
  }

  // Cross-Platform Research Mode
  async function runResearch() {
    const query = $('researchQuery').value.trim();
    if (!query) return toast('Koi topic ya idea likho!');
    const wrap = $('researchResults');
    const btn = $('btnRunResearch');
    btn.disabled = true;
    btn.textContent = 'Research Mode chal raha hai...';
    wrap.innerHTML = `<div class="card small muted">YouTube trends + cross-platform performance analyze ho raha hai...</div>`;

    try {
      if (!state.geminiKey) {
        wrap.innerHTML = `
          <div class="card">
            <div class="card-head"><h3>${esc(query)}</h3><span class="chip chip-amber">Demo Research</span></div>
            <div class="score-grid">
              <div class="score-box"><div class="score-num accent-amber">88</div><div class="score-name">YT Shorts</div></div>
              <div class="score-box"><div class="score-num accent-green">91</div><div class="score-name">IG Reels</div></div>
              <div class="score-box"><div class="score-num" style="color:var(--sky)">82</div><div class="score-name">FB Reels</div></div>
            </div>
            <p class="small muted"><strong>Tip:</strong> Live real-time YouTube competition check aur Gemini Deep Research ke liye <strong>Jarvis → ₹0 Setup Guide</strong> mein apni FREE Gemini API key add karo.</p>
          </div>`;
        return;
      }

      const trends = await searchYouTubeTrends(query);
      const trendList = trends.length
        ? trends.map((t) => `- "${t.title}" by ${t.channel} (${t.publishedAt})`).join('\n')
        : 'No direct YouTube API key added — analyzing using platform knowledge.';

      const raw = await callGemini(
        `Analyze this Hinglish Facts topic for cross-platform short-form performance AND YouTube 2026-2027 policy/YPP monetization safety: "${query}".
YouTube Search Competition:\n${trendList}

Return ONLY valid JSON:
{
  "verdict": "1 crisp Hinglish sentence verdict",
  "yt_score": 0,
  "yt_note": "short Hinglish reason",
  "ig_score": 0,
  "ig_note": "short Hinglish reason",
  "fb_score": 0,
  "fb_note": "short Hinglish reason",
  "winning_angle": "Best fresh angle to beat competitors (no editing tips)",
  "skip_risk": "Main mistake viewers will swipe away for & how to fix",
  "policy_note": "Any YPP / Inauthentic / Advertiser-Friendly / Copyright / AI-disclosure note (say 'Safe for YPP monetization' if clean)",
  "suggested_hook": "1 punchy Hinglish hook line"
}`,
        { system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}`, jsonMode: true }
      );
      const d = safeParseJson(raw);
      wrap.innerHTML = `
        <div class="card">
          <h3>${esc(query)}</h3>
          <p class="small muted mt-xs">${esc(d.verdict)}</p>
          <div class="score-grid">
            <div class="score-box"><div class="score-num accent-amber">${esc(d.yt_score)}</div><div class="score-name">YT Shorts</div></div>
            <div class="score-box"><div class="score-num accent-green">${esc(d.ig_score)}</div><div class="score-name">IG Reels</div></div>
            <div class="score-box"><div class="score-num" style="color:var(--sky)">${esc(d.fb_score)}</div><div class="score-name">FB Reels</div></div>
          </div>
          <div class="small stack">
            <div><strong>YouTube Shorts:</strong> ${esc(d.yt_note)}</div>
            <div><strong>Instagram Reels:</strong> ${esc(d.ig_note)}</div>
            <div><strong>Facebook Reels:</strong> ${esc(d.fb_note)}</div>
            <div class="hook-box" style="margin:4px 0;"><strong>Best Hook:</strong> ${esc(d.suggested_hook)}</div>
            <div><strong>Winning Angle:</strong> ${esc(d.winning_angle)}</div>
            <div><strong>Skip Risk & Fix:</strong> ${esc(d.skip_risk)}</div>
            ${d.policy_note ? `<div><strong>YPP / Policy Check:</strong> ${esc(d.policy_note)}</div>` : ''}
          </div>
          ${trends.length ? `<div class="note-banner mt-sm"><strong>Top Existing YT Hits:</strong><br>${trends.slice(0, 4).map((t) => `• ${esc(t.title)}`).join('<br>')}</div>` : ''}
          <button class="btn btn-primary full mt-sm" id="btnResearchToScript">Is Topic Pe Script Banao →</button>
        </div>`;
      const goBtn = $('btnResearchToScript');
      if (goBtn) {
        goBtn.onclick = () => {
          $('scriptTopic').value = query;
          switchTab('tab-script');
          generateScript(query);
        };
      }
    } catch (e) {
      wrap.innerHTML = `<div class="card small" style="color:var(--rose);">${esc(e.message)}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Deep Research Chalao';
    }
  }

  // ============ YOUTUBE ANALYTICS API v2 (PRIVATE CHANNEL DEEP STATS) ============
  function isoDateOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().slice(0, 10);
  }

  function formatSourceLabel(src) {
    const map = {
      SHORTS: 'Shorts Feed',
      YT_SEARCH: 'YouTube Search',
      SUBSCRIBER: 'Home / Subs Feed',
      RELATED_VIDEO: 'Suggested Videos',
      EXT_URL: 'External Share',
      YT_CHANNEL: 'Channel Page',
      NO_LINK_OTHER: 'Direct / Other',
      PLAYLIST: 'Playlist',
      NOTIFICATION: 'Notifications'
    };
    return map[src] || src;
  }

  function renderYppReadiness() {
    const el = $('yppReadinessWrap');
    if (!el) return;
    const ch = state.ytChannel || ytChannelInfo;
    const subs = ch?.title ? parseNum(ch.subs) : 0;
    const t1Pct = Math.min(100, Math.round((subs / 500) * 100));
    const t2Pct = Math.min(100, Math.round((subs / 1000) * 100));
    const isPostFeb = Date.now() >= new Date('2027-02-01T00:00:00Z').getTime();
    const t2Req = isPostFeb ? '20M Shorts/90d ya 8,000 hrs/365d' : '10M Shorts/90d ya 4,000 hrs (Feb 1, 2027 se 20M / 8,000 hrs!)';
    const subStatus = ch?.title
      ? `<strong>${esc(subs.toLocaleString('en-IN'))}</strong> / 500 (Tier 1) · 1,000 (Tier 2)`
      : `YouTube connect karte hi live subscriber progress yahan track hoga.`;

    el.innerHTML = `
      <div class="card-head">
        <h3>YPP Monetization & Policy Readiness</h3>
        <span class="chip chip-amber">${isPostFeb ? '2027 Rules' : 'Feb 2027 Alert'}</span>
      </div>
      <div class="small muted mb-xs">${subStatus}</div>
      <div class="ypp-meter">
        <div class="copy-row small"><span>Tier 1 · Fan Funding & Shopping (500 subs)</span><span class="mono">${t1Pct}%</span></div>
        <div class="progress-bar mt-xs"><div class="progress-fill" style="width:${t1Pct}%"></div></div>
        <div class="small muted mt-xs">Need: 3 uploads/90d + (3M Shorts/90d ya 3,000 hrs/12mo)</div>
      </div>
      <div class="ypp-meter mt-sm">
        <div class="copy-row small"><span>Tier 2 · Full Ad Revenue (1,000 subs)</span><span class="mono">${t2Pct}%</span></div>
        <div class="progress-bar mt-xs"><div class="progress-fill" style="width:${t2Pct}%; background: linear-gradient(90deg, #22c55e, #38bdf8);"></div></div>
        <div class="small muted mt-xs">Need: ${t2Req}</div>
      </div>
      <details class="policy-details mt-sm">
        <summary>YouTube 2026–2027 Full Policy Cheat Sheet</summary>
        <ul class="policy-list small">
          <li><strong>Feb 1, 2027 YPP Change:</strong> New Tier 2 applicants ko <code>20M</code> Shorts/90d ya <code>8,000</code> watch hrs/365d chahiye. Ongoing Shorts Pool revenue = rolling <code>10M</code>/90d (45% creator share, engaged views).</li>
          <li><strong>Inauthentic Content (3 Types):</strong> AI allowed hai, par <em>generic/template slideshows</em>, <em>shock-bait copied stories</em>, ya <em>AI doctor/finance/news persona</em> demonetize hota hai. Custom motion graphics + original Hinglish VO = SAFE!</li>
          <li><strong>Reused Content:</strong> Doosron ke clips/compilations bina strong original value ke fail hote hain (permission ho tab bhi). Whole-channel review hota hai — appeal se pehle video delete mat karo (21 din appeal, 90 din reapply).</li>
          <li><strong>AI Disclosure:</strong> Realistic AI face/voice/real event pe Studio toggle ON karo. Motion graphics ke liye zaroori nahi; disclosure se reach nahi ghatti.</li>
          <li><strong>Shorts &gt;60s Music Block:</strong> Vertical/square Shorts max 3 min chalte hain, par <strong>60s se bade Short mein Content ID music laga to globally BLOCK</strong> ho jata hai! 30–45s best retention.</li>
          <li><strong>Strikes &amp; Safety:</strong> Copyright/Community = 3 active strikes (90 din) → permanent termination. Clickbait/misleading title, profanity (Yellow $), ya fake subs se bacho. "10 sec / credit" myth hai!</li>
          <li><strong>Growth Bridge:</strong> Shorts se fast subs lo → audience banne par Long Videos (55% ad share, higher RPM) add karo taaki income stable rahe.</li>
        </ul>
      </details>`;
  }

  function renderAnalytics() {
    renderYppReadiness();
    const wrap = $('analyticsSummaryWrap');
    if (!wrap) return;
    const a = state.ytAnalytics;
    if (!a || !a.overview) {
      wrap.innerHTML = `<div class="card small muted" style="text-align:center;">Abhi Analytics sync nahi hua. <strong>Sync Analytics</strong> tap karke real watch time, avg %, subs +/- & traffic sources lao.</div>`;
      return;
    }
    const o = a.overview;
    const topVidsHtml = (a.topVideos || []).length
      ? a.topVideos.map((v, idx) => `
          <div class="copy-item">
            <div class="small"><strong>${idx + 1}. ${esc(v.title.slice(0, 56))}</strong></div>
            <div class="mono small muted">${esc(v.views)} views · ${esc(v.avgPct)}% viewed · ${esc(v.avgDur)}s avg · +${esc(v.subsGained)} subs · ${esc(v.shares)} shares</div>
          </div>`).join('')
      : `<div class="small muted">Is period mein video data abhi nahi aaya (YouTube Analytics 24–48 hr delay rakhta hai).</div>`;

    const trafficHtml = (a.trafficSources || []).length
      ? a.trafficSources.map((s) => `
          <div class="copy-row small">
            <span>${esc(formatSourceLabel(s.source))}</span>
            <span class="mono"><strong>${esc(s.views)}</strong> views (${esc(s.pct)}%)</span>
          </div>`).join('')
      : `<div class="small muted">Traffic source breakdown available nahi hai.</div>`;

    wrap.innerHTML = `
      <article class="card">
        <div class="card-head">
          <h3>Last ${esc(a.days)} Days Overview</h3>
          <span class="chip chip-green">${esc(a.syncedAt || 'Synced')}</span>
        </div>
        <div class="score-grid">
          <div class="score-box"><div class="score-num">${esc(o.views)}</div><div class="score-name">Views</div></div>
          <div class="score-box"><div class="score-num">${esc(o.watchMinutes)}</div><div class="score-name">Watch Min</div></div>
          <div class="score-box"><div class="score-num">${esc(o.avgViewPct)}%</div><div class="score-name">Avg Viewed</div></div>
        </div>
        <div class="score-grid">
          <div class="score-box"><div class="score-num">${esc(o.avgViewDurationSec)}s</div><div class="score-name">Avg Dur</div></div>
          <div class="score-box"><div class="score-num">+${esc(o.subsGained)}/-${esc(o.subsLost)}</div><div class="score-name">Subs</div></div>
          <div class="score-box"><div class="score-num">${esc(o.shares)}</div><div class="score-name">Shares</div></div>
        </div>
      </article>
      <article class="card">
        <h3 class="mb-xs">Top Performing Videos</h3>
        ${topVidsHtml}
      </article>
      <article class="card">
        <h3 class="mb-xs">Traffic Sources</h3>
        <div class="stack">${trafficHtml}</div>
      </article>`;
  }

  async function syncYouTubeAnalytics() {
    const btn = $('btnSyncAnalytics');
    const status = $('analyticsStatus');
    const days = Number($('analyticsDays')?.value || 28);
    btn.disabled = true;
    btn.textContent = 'Syncing...';

    try {
      const hasToken = await ensureYouTubeToken();
      if (!hasToken || !ytAccessToken) {
        status.textContent = 'Pehle Jarvis → ₹0 Setup Guide mein "Save & Connect YouTube" dabao (taaki Analytics permission mile).';
        status.style.color = 'var(--amber)';
        return;
      }

      const startDate = isoDateOffset(days);
      const endDate = isoDateOffset(0);
      const base = 'https://youtubeanalytics.googleapis.com/v2/reports';
      const hdrs = { Authorization: `Bearer ${ytAccessToken}` };

      const [ovRes, vidRes, srcRes] = await Promise.all([
        fetch(`${base}?ids=channel==MINE&startDate=${startDate}&endDate=${endDate}&metrics=views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained,subscribersLost`, { headers: hdrs }),
        fetch(`${base}?ids=channel==MINE&startDate=${startDate}&endDate=${endDate}&metrics=views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,shares,subscribersGained&dimensions=video&sort=-views&maxResults=8`, { headers: hdrs }),
        fetch(`${base}?ids=channel==MINE&startDate=${startDate}&endDate=${endDate}&metrics=views,estimatedMinutesWatched&dimensions=insightTrafficSourceType&sort=-views`, { headers: hdrs })
      ]);

      if (ovRes.status === 401) {
        storeYtToken('', 0);
        updateConnectionBadge();
        status.textContent = 'Session expire ho gaya — 1-tap reconnect karo!';
        status.style.color = 'var(--rose)';
        return;
      }
      if (ovRes.status === 403) {
        const errTxt = await ovRes.text();
        status.textContent = errTxt.toLowerCase().includes('insufficient')
          ? '⚠️ Analytics permission add hui hai! Setup tab mein 1 baar "Save & Connect YouTube" dubara tap karke Allow karo.'
          : '⚠️ Google Cloud Console → APIs & Services → Library mein "YouTube Analytics API" Enable karo, phir try karo.';
        status.style.color = 'var(--rose)';
        return;
      }
      if (!ovRes.ok) {
        const errTxt = await ovRes.text();
        throw new Error(`Analytics API error (${ovRes.status}): ${errTxt.slice(0, 140)}`);
      }

      const ovData = await ovRes.json();
      const row = (ovData.rows && ovData.rows[0]) || [0, 0, 0, 0, 0, 0, 0, 0, 0];
      const overview = {
        views: Number(row[0] || 0).toLocaleString('en-IN'),
        watchMinutes: Number(Math.round(row[1] || 0)).toLocaleString('en-IN'),
        avgViewDurationSec: Math.round(row[2] || 0),
        avgViewPct: Number(row[3] || 0).toFixed(1),
        likes: Number(row[4] || 0).toLocaleString('en-IN'),
        comments: Number(row[5] || 0).toLocaleString('en-IN'),
        shares: Number(row[6] || 0).toLocaleString('en-IN'),
        subsGained: Number(row[7] || 0).toLocaleString('en-IN'),
        subsLost: Number(row[8] || 0).toLocaleString('en-IN')
      };

      const titleMap = new Map((state.ytRecentVideos || []).map((v) => [v.id, v.title]));
      let topVideos = [];
      if (vidRes.ok) {
        const vd = await vidRes.json();
        const rows = vd.rows || [];
        const missingIds = rows.map((r) => r[0]).filter((id) => !titleMap.has(id));
        if (missingIds.length) {
          try {
            const tr = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${encodeURIComponent(missingIds.join(','))}`, { headers: hdrs });
            if (tr.ok) {
              const td = await tr.json();
              (td.items || []).forEach((it) => titleMap.set(it.id, it.snippet?.title || it.id));
            }
          } catch { /* ignore */ }
        }
        topVideos = rows.map((r) => ({
          id: r[0],
          title: titleMap.get(r[0]) || r[0],
          views: Number(r[1] || 0).toLocaleString('en-IN'),
          watchMin: Math.round(r[2] || 0),
          avgDur: Math.round(r[3] || 0),
          avgPct: Number(r[4] || 0).toFixed(1),
          likes: Number(r[5] || 0),
          shares: Number(r[6] || 0),
          subsGained: Number(r[7] || 0)
        }));
      }

      let trafficSources = [];
      if (srcRes.ok) {
        const sd = await srcRes.json();
        const sRows = sd.rows || [];
        const totalV = sRows.reduce((acc, r) => acc + Number(r[1] || 0), 0) || 1;
        trafficSources = sRows.slice(0, 6).map((r) => ({
          source: r[0],
          views: Number(r[1] || 0).toLocaleString('en-IN'),
          pct: Math.round((Number(r[1] || 0) / totalV) * 100)
        }));
      }

      state.ytAnalytics = {
        days,
        startDate,
        endDate,
        syncedAt: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
        overview,
        topVideos,
        trafficSources
      };
      saveState();
      renderAnalytics();
      status.textContent = `✅ Live Analytics synced (${days} days)! Jarvis Chat ab exact numbers jaanta hai.`;
      status.style.color = 'var(--green)';
      toast('YouTube Analytics synced! 📊');
    } catch (e) {
      status.textContent = `❌ ${e.message}`;
      status.style.color = 'var(--rose)';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Sync Analytics';
    }
  }

  async function diagnoseChannelAnalytics() {
    const box = $('analyticsDiagnosisBox');
    if (!state.ytAnalytics || !state.ytAnalytics.overview) {
      toast('Pehle "Sync Analytics" tap karo!');
      return;
    }
    box.classList.remove('hidden');
    if (!state.geminiKey) {
      box.textContent = 'Strict AI Diagnosis ke liye Setup tab mein apni FREE Gemini API key add karo.';
      return;
    }
    box.textContent = 'Jarvis real numbers, YPP roadmap & policy risk calculate kar raha hai...';
    try {
      const res = await callGemini(
        `Do a brutal, data-only growth & monetization audit of this faceless Hinglish Facts YouTube Shorts channel using the REAL YouTube Analytics numbers below. Do NOT flatter.
Cover clearly:
1. What is FAILING/WEAK (with exact numbers vs benchmarks: Shorts 70%+ stayed, 85%+ avg viewed on 30-45s).
2. What is WORKING (repeat this pattern without template cloning).
3. Exact YPP Monetization Roadmap (Tier 1: 500 subs + 3M Shorts/3,000 hrs; Tier 2: 1,000 subs + 10M->20M Shorts / 4,000->8,000 hrs after Feb 1, 2027) — include when to layer Long-form videos for higher RPM & watch hours.
4. Any YouTube Policy / Inauthentic Content / Shorts >60s music risk visible from video titles/durations.
5. 3 concrete mathematical next moves (NO unsolicited video editing tips unless asked).

${buildChannelContext()}`,
        { system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}` }
      );
      box.innerHTML = `<strong>Jarvis Data & YPP Audit:</strong><br>${esc(res).replace(/\n/g, '<br>')}`;
    } catch (e) {
      box.textContent = e.message;
    }
  }

  // ============ LIVE YOUTUBE VIDEO URL INSPECTOR ============
  function extractYouTubeVideoId(input) {
    const s = (input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const patterns = [
      /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
    ];
    for (const re of patterns) {
      const m = re.exec(s);
      if (m) return m[1];
    }
    return '';
  }

  async function inspectYouTubeVideo() {
    const urlInput = $('inspectUrlInput').value.trim();
    const out = $('inspectVideoResult');
    const vid = extractYouTubeVideoId(urlInput);
    if (!vid) {
      out.innerHTML = `<div class="info-box">Valid YouTube video/Short link paste karo (e.g. youtube.com/shorts/... ya youtu.be/...).</div>`;
      return;
    }
    const canonicalUrl = `https://www.youtube.com/watch?v=${vid}`;
    const watchVideo = $('toggleWatchVideo') ? $('toggleWatchVideo').checked : true;
    const btn = $('btnInspectVideo');
    btn.disabled = true;
    btn.textContent = watchVideo ? 'Jarvis video dekh & sun raha hai...' : 'Video data fetch ho raha hai...';
    out.innerHTML = `<div class="small muted">${watchVideo ? 'Jarvis video ke visuals, text, pacing aur audio/SFX analyze kar raha hai (10–25 sec lag sakta hai)...' : 'YouTube se live video stats aa rahe hain...'}</div>`;

    try {
      // 1. Fetch real public metadata/stats if YouTube OAuth or API Key available (optional — Gemini Vision still works without it!)
      let metaHtml = '';
      let statsCtx = '';
      try {
        const hasToken = await ensureYouTubeToken();
        const hdrs = hasToken && ytAccessToken ? { Authorization: `Bearer ${ytAccessToken}` } : {};
        const keyParam = !(hasToken && ytAccessToken) && state.ytApiKey ? `&key=${encodeURIComponent(state.ytApiKey)}` : '';
        if ((hasToken && ytAccessToken) || state.ytApiKey) {
          const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${encodeURIComponent(vid)}${keyParam}`, { headers: hdrs });
          if (res.ok) {
            const data = await res.json();
            const item = data.items?.[0];
            if (item) {
              const views = Number(item.statistics?.viewCount || 0);
              const likes = Number(item.statistics?.likeCount || 0);
              const comments = Number(item.statistics?.commentCount || 0);
              const pub = item.snippet?.publishedAt || '';
              const ageDays = Math.max(1, Math.round((Date.now() - new Date(pub).getTime()) / 86400000));
              const vpd = Math.round(views / ageDays);
              const engRate = views > 0 ? (((likes + comments) / views) * 100).toFixed(2) : '0.00';
              const dur = parseIsoDuration(item.contentDetails?.duration);
              const tags = (item.snippet?.tags || []).slice(0, 10).join(', ') || 'None';
              const title = item.snippet?.title || '';
              const channel = item.snippet?.channelTitle || '';
              statsCtx = `Title: ${title}\nChannel: ${channel}\nDuration: ${dur}\nViews: ${views.toLocaleString('en-IN')} (${vpd.toLocaleString('en-IN')} views/day over ${ageDays}d)\nLikes: ${likes}, Comments: ${comments}, Engagement Rate: ${engRate}%\nTags: ${tags}\nDescription snippet: ${(item.snippet?.description || '').slice(0, 300)}`;
              metaHtml = `
                <div class="small"><strong>${esc(title)}</strong></div>
                <div class="small muted">${esc(channel)} · ${esc(dur)} · ${esc(pub.slice(0, 10))} (${ageDays}d ago)</div>
                <div class="score-grid mt-xs">
                  <div class="score-box"><div class="score-num">${esc(views.toLocaleString('en-IN'))}</div><div class="score-name">Views</div></div>
                  <div class="score-box"><div class="score-num">${esc(vpd.toLocaleString('en-IN'))}</div><div class="score-name">Views/Day</div></div>
                  <div class="score-box"><div class="score-num">${esc(engRate)}%</div><div class="score-name">Eng Rate</div></div>
                </div>
                <div class="small muted">Likes: <strong>${esc(likes.toLocaleString('en-IN'))}</strong> · Comments: <strong>${esc(comments.toLocaleString('en-IN'))}</strong></div>
                <div class="small muted mt-xs"><strong>Tags:</strong> ${esc(tags)}</div>`;
            }
          }
        }
      } catch { /* non-fatal, continue to Gemini Vision */ }

      if (!state.geminiKey && !metaHtml) {
        out.innerHTML = `<div class="info-box">Setup tab mein apni FREE <strong>Gemini API key</strong> (video dekhne ke liye) ya YouTube connect (stats ke liye) add karo!</div>`;
        return;
      }

      // 2. Actually WATCH & LISTEN to the public YouTube video using Gemini API file_data (free tier: up to 8 hrs/day!)
      let aiBreakdown = '';
      if (state.geminiKey && watchVideo) {
        try {
          const visionPrompt = `Watch and listen carefully to this YouTube video (both visuals/text/motion AND spoken audio/music/SFX). Give a brutal, honest, no-yes-man Roman Hinglish creator audit with exact timestamps!
${statsCtx ? `\nReal YouTube stats:\n${statsCtx}\n` : ''}
Cover strictly:
1. Hook (0:00–0:03): Visually aur audio mein kya hua — viewer rukega ya swipe karega? (Score /10)
2. Audio, Voice & SFX: Voice clarity, energy, background music balance, pauses, ya SFX mistakes (exact timestamps!).
3. Visuals & Pacing: Kahan scene slow/boring ya cluttered hua (exact timestamps!).
4. Policy, Copyright & Monetization Check: Any reused/inauthentic template risk, >60s claimed-music risk, misleading clickbait, AI disclosure need, or advertiser-friendly (Yellow $) red flag?
5. Mistakes & Exact Fix Plan: 3 specific fixes to make a sharper, higher-retention, YPP-safe Hinglish Facts Short.
6. Overall Verdict: PASS / WARNING / REJECT + score /100.

Keep it crisp, direct, and honest — never flatter blindly.`;

          const visionText = await callGemini(visionPrompt, {
            system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}`,
            contents: [{
              role: 'user',
              parts: [
                { file_data: { file_uri: canonicalUrl, mime_type: 'video/*' } },
                { text: visionPrompt }
              ]
            }]
          });
          aiBreakdown = `<div class="info-box mt-sm"><strong>👁️ Jarvis Video Watch & Audio Audit:</strong><br><span class="small muted">Direct Gemini Video Understanding (visuals + voice + SFX, 1 FPS)</span><br><br>${esc(visionText).replace(/\n/g, '<br>')}</div>`;
        } catch (vErr) {
          // Honest fallback if private/unlisted or unsupported URL
          let fallbackNote = `<div class="small muted mt-xs">⚠️ Direct video watch fail (${esc(vErr.message.slice(0, 120))}). Private/Unlisted video ko Gemini nahi dekh sakta — sirf <strong>Public</strong> YouTube videos chalte hain.</div>`;
          if (statsCtx) {
            try {
              const analysis = await callGemini(
                `Analyze this REAL YouTube video strictly from metadata/stats (do NOT pretend you watched the pixels/audio).\n\n${statsCtx}\n\nGive 4 crisp Roman Hinglish bullet points on why it worked/underperformed, any policy/YPP/clickbait risk, and how to beat it.`,
                { system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}` }
              );
              fallbackNote += `<div class="info-box mt-xs"><strong>Jarvis Metadata Breakdown:</strong><br>${esc(analysis).replace(/\n/g, '<br>')}</div>`;
            } catch { /* ignore */ }
          }
          aiBreakdown = fallbackNote;
        }
      } else if (state.geminiKey && statsCtx) {
        const analysis = await callGemini(
          `Analyze this REAL YouTube video strictly from metadata/stats (do NOT pretend you watched the pixels/audio).\n\n${statsCtx}\n\nGive 4 crisp Roman Hinglish bullet points on why it worked/underperformed, any policy/YPP/clickbait risk, and how to beat it.`,
          { system: `${JARVIS_CORE_RULES}\n${YOUTUBE_KNOWLEDGE_BASE}` }
        );
        aiBreakdown = `<div class="info-box mt-sm"><strong>Jarvis Metadata Breakdown:</strong><br>${esc(analysis).replace(/\n/g, '<br>')}</div>`;
      }

      out.innerHTML = `<div class="copy-item">${metaHtml || `<div class="small muted">Public URL: ${esc(canonicalUrl)}</div>`}${aiBreakdown}</div>`;
    } catch (e) {
      out.innerHTML = `<div class="info-box">${esc(e.message)}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Video Dekh Kar Audit Karo';
    }
  }

  // YouTube OAuth Connect (Client-side GIS with saved token + 1-tap silent reconnect)
  function validateClientId(clientId) {
    if (!clientId) return 'Pehle Google OAuth Client ID paste karo.';
    if (/^GOCSPX-/i.test(clientId)) return 'Ye Client Secret lag raha hai! "Client ID" copy karo (jo .apps.googleusercontent.com pe khatam hota hai).';
    if (/^AIza/i.test(clientId)) return 'Ye API Key lag rahi hai! Upar "Google OAuth Client ID" box mein .apps.googleusercontent.com wala ID paste karo.';
    if (!clientId.endsWith('.apps.googleusercontent.com')) return 'Client ID aadha lag raha hai — uske end mein ".apps.googleusercontent.com" hona chahiye.';
    return '';
  }

  function storeYtToken(token, expiresInSec) {
    ytAccessToken = token || '';
    state.ytAccessToken = ytAccessToken;
    state.ytTokenExpiresAt = ytAccessToken ? Date.now() + (Math.max(300, Number(expiresInSec) || 3500) * 1000) : 0;
    saveState();
  }

  function ensureYouTubeToken() {
    hydrateRuntimeToken();
    if (ytAccessToken && state.ytTokenExpiresAt && Date.now() < state.ytTokenExpiresAt - 60000) {
      return Promise.resolve(true);
    }
    const clientId = (state.ytClientId || $('cfgYtClientId')?.value || '').trim();
    if (!clientId || validateClientId(clientId)) return Promise.resolve(false);
    if (!window.google || !google.accounts || !google.accounts.oauth2) return Promise.resolve(false);

    return new Promise((resolve) => {
      try {
        const tc = google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: YT_SCOPES,
          callback: async (resp) => {
            if (resp.error || !resp.access_token) {
              resolve(false);
              return;
            }
            storeYtToken(resp.access_token, resp.expires_in);
            updateConnectionBadge();
            resolve(true);
          },
          error_callback: () => resolve(false)
        });
        tc.requestAccessToken({ prompt: '' });
      } catch {
        resolve(false);
      }
    });
  }

  function connectYouTube() {
    const clientId = $('cfgYtClientId').value.trim();
    const apiKey = $('cfgYtApiKey').value.trim();
    state.ytClientId = clientId;
    state.ytApiKey = apiKey;
    saveState();

    const err = validateClientId(clientId);
    if (err) {
      $('ytAuthStatus').textContent = `❌ ${err}`;
      $('ytAuthStatus').style.color = 'var(--rose)';
      return;
    }
    if (!window.google || !google.accounts || !google.accounts.oauth2) {
      $('ytAuthStatus').textContent = 'Google login script load nahi hua — internet check karke page refresh karo.';
      return;
    }

    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: YT_SCOPES,
      callback: async (resp) => {
        if (resp.error) {
          $('ytAuthStatus').textContent = `Login fail: ${resp.error}`;
          $('ytAuthStatus').style.color = 'var(--rose)';
          return;
        }
        storeYtToken(resp.access_token, resp.expires_in);
        $('ytAuthStatus').textContent = 'YouTube Connected! Channel info & videos load ho rahe hain...';
        $('ytAuthStatus').style.color = 'var(--green)';
        updateConnectionBadge();
        await fetchChannelInfo();
      }
    });
    // Use silent/1-tap reconnect if user already connected once before
    tokenClient.requestAccessToken({ prompt: state.ytChannel?.id ? '' : 'consent' });
  }

  async function fetchChannelInfo() {
    if (!ytAccessToken) return;
    try {
      const res = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&mine=true', {
        headers: { Authorization: `Bearer ${ytAccessToken}` }
      });
      if (res.status === 401) {
        storeYtToken('', 0);
        updateConnectionBadge();
        renderChannelCard();
        $('ytAuthStatus').textContent = 'Session expire ho gaya — ek baar "Save & Connect YouTube" tap karo (1-tap reconnect!).';
        return;
      }
      const data = await res.json();
      const ch = data.items?.[0];
      if (!ch) {
        $('ytAuthStatus').textContent = 'Is Gmail par koi YouTube channel nahi mila.';
        return;
      }
      ytChannelId = ch.id;
      const syncedAt = new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      const channelObj = {
        id: ch.id,
        title: ch.snippet?.title || '',
        handle: ch.snippet?.customUrl || '',
        description: (ch.snippet?.description || '').slice(0, 240),
        subs: Number(ch.statistics?.subscriberCount || 0).toLocaleString('en-IN'),
        views: Number(ch.statistics?.viewCount || 0).toLocaleString('en-IN'),
        videos: Number(ch.statistics?.videoCount || 0).toLocaleString('en-IN'),
        syncedAt
      };

      // Fetch up to 10 recent uploaded videos + stats so Jarvis knows every video
      let recentVideos = [];
      const uploadsPlaylistId = ch.contentDetails?.relatedPlaylists?.uploads;
      if (uploadsPlaylistId) {
        try {
          const plRes = await fetch(
            `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${encodeURIComponent(uploadsPlaylistId)}&maxResults=10`,
            { headers: { Authorization: `Bearer ${ytAccessToken}` } }
          );
          if (plRes.ok) {
            const plData = await plRes.json();
            const vidIds = (plData.items || [])
              .map((it) => it.contentDetails?.videoId)
              .filter(Boolean);
            if (vidIds.length) {
              const vRes = await fetch(
                `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${encodeURIComponent(vidIds.join(','))}`,
                { headers: { Authorization: `Bearer ${ytAccessToken}` } }
              );
              if (vRes.ok) {
                const vData = await vRes.json();
                recentVideos = (vData.items || []).map((v) => ({
                  id: v.id,
                  title: v.snippet?.title || 'Untitled',
                  views: Number(v.statistics?.viewCount || 0).toLocaleString('en-IN'),
                  likes: Number(v.statistics?.likeCount || 0).toLocaleString('en-IN'),
                  comments: Number(v.statistics?.commentCount || 0).toLocaleString('en-IN'),
                  duration: parseIsoDuration(v.contentDetails?.duration),
                  publishedAt: (v.snippet?.publishedAt || '').slice(0, 10)
                }));
              }
            }
          }
        } catch { /* non-fatal */ }
      }

      ytChannelInfo = channelObj;
      state.ytChannel = channelObj;
      state.ytRecentVideos = recentVideos;
      saveState();
      updateConnectionBadge();
      renderChannelCard();
      toast(`Connected: ${channelObj.title} (${recentVideos.length} videos loaded) ✅`);
    } catch (e) {
      $('ytAuthStatus').textContent = `Channel error: ${e.message}`;
    }
  }

  // Real YouTube Data API v3 Resumable Upload from Android Phone
  async function uploadToYouTube() {
    if (!selectedVideoFile) return toast('Pehle gallery se video select karo!');
    const title = $('upTitle').value.trim();
    if (!title) return toast('Title khali nahi ho sakta!');
    const hasToken = await ensureYouTubeToken();
    if (!hasToken || !ytAccessToken) {
      toast('Pehle Jarvis → ₹0 Setup Guide mein 1-tap YouTube connect karo!');
      return switchTab('tab-jarvis', 'setup');
    }

    const wrap = $('uploadProgressWrap');
    const fill = $('uploadProgressFill');
    const status = $('uploadStatusText');
    const okBox = $('uploadSuccessBox');
    okBox.classList.add('hidden');
    wrap.classList.remove('hidden');
    fill.style.width = '5%';
    status.textContent = 'Upload session start ho raha hai...';

    const btn = $('btnUploadYT');
    btn.disabled = true;

    try {
      const tags = $('upTags').value.split(',').map((t) => t.trim()).filter(Boolean);
      const metadata = {
        snippet: {
          title: title.slice(0, 100),
          description: $('upDesc').value.trim(),
          tags,
          categoryId: $('upCategory').value
        },
        status: {
          privacyStatus: $('upPrivacy').value,
          selfDeclaredMadeForKids: false
        }
      };

      const initRes = await fetch('https://www.googleapis.com/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ytAccessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Length': String(selectedVideoFile.size),
          'X-Upload-Content-Type': selectedVideoFile.type || 'video/mp4'
        },
        body: JSON.stringify(metadata)
      });

      if (!initRes.ok) {
        const err = await initRes.text();
        throw new Error(`Upload init failed (${initRes.status}): ${err.slice(0, 180)}`);
      }
      const uploadUrl = initRes.headers.get('Location');
      if (!uploadUrl) throw new Error('Upload URL nahi mila.');

      const videoResp = await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('PUT', uploadUrl, true);
        xhr.setRequestHeader('Content-Type', selectedVideoFile.type || 'video/mp4');
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const pct = Math.round((e.loaded / e.total) * 100);
            fill.style.width = `${pct}%`;
            status.textContent = `Uploading: ${pct}% (${(e.loaded / 1048576).toFixed(1)} / ${(e.total / 1048576).toFixed(1)} MB)`;
          }
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(new Error(`Upload failed (${xhr.status}): ${xhr.responseText.slice(0, 160)}`));
          }
        };
        xhr.onerror = () => reject(new Error('Network error during upload.'));
        xhr.send(selectedVideoFile);
      });

      const videoId = videoResp.id;
      if (selectedThumbFile && videoId) {
        status.textContent = 'Thumbnail set ho raha hai...';
        const thumbRes = await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${encodeURIComponent(videoId)}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${ytAccessToken}`,
            'Content-Type': selectedThumbFile.type || 'image/jpeg'
          },
          body: selectedThumbFile
        });
        if (!thumbRes.ok) {
          status.textContent = 'Video upload ho gaya (Shorts/custom thumbnail ke liye channel verified hona zaroori hai).';
        }
      }

      fill.style.width = '100%';
      status.textContent = 'Done! ✅';
      okBox.classList.remove('hidden');
      okBox.innerHTML = `<strong>Video Uploaded! 🎉</strong><br>Title, description & tags set ho gaye hain.<br><a href="https://studio.youtube.com/video/${esc(videoId)}/edit" target="_blank" rel="noopener">YouTube Studio mein kholo (Public karne ke liye) →</a>`;
      toast('Video YouTube par upload ho gaya!');
    } catch (e) {
      status.textContent = `Error: ${e.message}`;
      toast('Upload fail hua — status padho.');
    } finally {
      btn.disabled = false;
    }
  }

  // Smart Comments Sync & Auto-Pilot
  async function syncAndProcessComments() {
    const btn = $('btnSyncComments');
    btn.disabled = true;
    btn.textContent = 'Comments check ho rahe hain...';

    try {
      const hasToken = await ensureYouTubeToken();
      const chId = ytChannelId || state.ytChannel?.id || '';
      if (!hasToken || !ytAccessToken || !chId) {
        toast('YouTube session expired hai — Setup tab mein 1-tap "Save & Connect YouTube" dabao!');
        return switchTab('tab-jarvis', 'setup');
      }

      const res = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&allThreadsRelatedToChannelId=${encodeURIComponent(chId)}&maxResults=20&order=time`, {
        headers: { Authorization: `Bearer ${ytAccessToken}` }
      });
      if (res.status === 401) {
        storeYtToken('', 0);
        updateConnectionBadge();
        renderChannelCard();
        toast('YouTube session expire ho gaya — 1-tap reconnect karo!');
        return switchTab('tab-jarvis', 'setup');
      }
      if (!res.ok) throw new Error(`Comments API error (${res.status})`);
      const data = await res.json();
      const threads = data.items || [];

      const titleMap = new Map((state.ytRecentVideos || []).map((v) => [v.id, v.title]));
      const knownIds = new Set([
        ...state.pendingComments.map((c) => c.id),
        ...state.autoReplied.map((c) => c.id)
      ]);

      let newCount = 0;
      let repliedCount = 0;
      let queuedCount = 0;
      for (const th of threads) {
        const top = th.snippet?.topLevelComment;
        if (!top) continue;
        const cid = top.id;
        if (knownIds.has(cid)) continue;
        const authorCh = top.snippet?.authorChannelId?.value;
        if (authorCh === chId) continue;
        if ((th.snippet?.totalReplyCount || 0) > 0) continue;

        const text = (top.snippet?.textOriginal || '').trim();
        const author = top.snippet?.authorDisplayName || 'Viewer';
        const videoTitle = titleMap.get(th.snippet?.videoId) || 'Channel Video';
        if (!text) continue;
        newCount++;

        let classification = {
          intent: 'unclear_language',
          confidence: 0.4,
          reason: 'Gemini key missing — manual confirm recommended.',
          reply: 'Comment ke liye thank you! 🙌'
        };

        try {
          if (state.geminiKey) {
            const raw = await callGemini(
              `Classify this YouTube comment on an Indian Hinglish Facts channel and draft a matching natural reply.
Video title: "${videoTitle}"
Commenter name: "${author}"
Comment: "${text}"

Rules:
- Match viewer vibe: funny -> witty friendly Hinglish reply; question -> helpful accurate answer; praise -> warm thank-you; suggestion -> appreciate the idea.
- Keep it gender-neutral unless the commenter clearly uses gendered words (do NOT call everyone "bhai" or "bro" — use warm friendly tone like "Shukriya!", "Bilkul!", "Sahi pakda!", etc.).
- Set intent="unclear_language" if language is unfamiliar/mixed regional/slang you are not 100% confident about OR intent="sensitive" if asking for personal info, spam, hate, collab/money, or controversy.
- Keep reply short (1 natural sentence, no robotic text).

Return ONLY JSON:
{"intent":"question|funny|praise|suggestion|unclear_language|sensitive|spam","confidence":0.0,"reason":"short reason if needs review","reply":"string"}`,
              { jsonMode: true }
            );
            classification = safeParseJson(raw);
          }

          const needsPermission =
            ['unclear_language', 'sensitive', 'spam'].includes(classification.intent) ||
            (classification.confidence || 0) < 0.7 ||
            !state.autoComments;

          if (needsPermission) {
            state.pendingComments.unshift({
              id: cid,
              author,
              video_title: videoTitle,
              text,
              detected_intent: classification.intent,
              reason: classification.reason || 'Language ya context confirm karo.',
              suggested_reply: classification.reply,
              confidence: classification.confidence,
              timestamp: 'Just now'
            });
            queuedCount++;
          } else {
            await postYouTubeReply(cid, classification.reply);
            state.autoReplied.unshift({
              id: cid,
              author,
              video_title: videoTitle,
              text,
              detected_intent: classification.intent,
              reply_sent: classification.reply,
              timestamp: 'Auto just now'
            });
            repliedCount++;
          }
        } catch (itemErr) {
          state.pendingComments.unshift({
            id: cid,
            author,
            video_title: videoTitle,
            text,
            detected_intent: 'review',
            reason: `Auto-reply pause hua: ${itemErr.message.slice(0, 70)}`,
            suggested_reply: classification.reply || 'Thank you so much for watching! 🙌',
            confidence: 0.3,
            timestamp: 'Just now'
          });
          queuedCount++;
        }
      }

      saveState();
      renderComments();
      toast(newCount ? `${repliedCount} auto-replied, ${queuedCount} permission queue mein!` : 'Koi naya unreplied comment nahi mila.');
    } catch (e) {
      toast(e.message);
    } finally {
      btn.disabled = false;
      btn.textContent = 'New Comments Check & Process Karo';
    }
  }

  async function postYouTubeReply(parentId, text) {
    if (!ytAccessToken || String(parentId).startsWith('demo-')) return true;
    const res = await fetch('https://www.googleapis.com/youtube/v3/comments?part=snippet', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${ytAccessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        snippet: { parentId, textOriginal: text }
      })
    });
    if (!res.ok) throw new Error(`Reply post fail (${res.status})`);
    return true;
  }

  // Friendly Jarvis Chat
  async function sendChatMessage(text) {
    const msg = (text || $('chatInput').value).trim();
    if (!msg) return;
    $('chatInput').value = '';
    state.chatHistory.push({ role: 'user', text: msg });
    renderChat();

    try {
      let reply = '';
      if (!state.geminiKey) {
        if (state.ytChannel?.title && /channel|naam|name|subs|view|video/i.test(msg)) {
          reply = `Boss, tumhare channel ka naam "${state.ytChannel.title}" hai (${state.ytChannel.subs} subs, ${state.ytChannel.views} views, ${state.ytChannel.videos} videos)! Full AI chat ke liye Setup tab mein Gemini API key add kar do.`;
        } else if (/policy|monetiz|ypp|strike|copyright|inauthentic|reused|ai|2027/i.test(msg)) {
          reply = `Quick YouTube Policy Brief (2026–2027):\n• YPP Tier 1: 500 subs + 3 uploads/90d + (3M Shorts/90d ya 3,000 hrs/12mo).\n• YPP Tier 2 (Full Ads): Feb 1, 2027 se new applicants ko 1,000 subs + (20M Shorts/90d ya 8,000 hrs/365d) chahiye! (Abhi Jan 31 tak 10M / 4,000 hrs).\n• Inauthentic/AI rule: Custom motion graphics + original Hinglish VO = SAFE. Template/copied slideshows fail hote hain.\n• >60s Short mein Content ID music = GLOBALLY BLOCK.\n\nDeep personalized strategy ke liye Setup tab mein FREE Gemini key add kar do!`;
        } else {
          reply = `Demo mode mein hoon boss! Agar tum live AI dimaag chahte ho to "₹0 Setup Guide" tab mein FREE Gemini API key paste kar do (no card).\n\nWaise quick jawab: Shorts ke liye pehle 2 seconds mein direct shock/question hook rakho, 30–45s tight script bolo, aur zero filler rakho!`;
        }
      } else {
        const channelCtx = buildChannelContext();
        const system = `You are Jarvis, a sharp, brutally honest, practical Indian AI YouTube Channel Manager whose #1 goal is growing the user's faceless Hinglish Facts channel safely and reaching/keeping YouTube Partner Program (YPP) monetization. You know YouTube policies inside out (YPP 2026–2027 changes, Inauthentic/Reused content, AI disclosure, Shorts >60s claimed-music block, Copyright/Strikes, Advertiser-Friendly, SEO & growth mechanics) plus Instagram Reels, Facebook Reels, and modern AI tools (Gemini, ChatGPT, Claude).
${JARVIS_CORE_RULES}
${YOUTUBE_KNOWLEDGE_BASE}
USER PROFILE:
- Student & motion graphics editor running a faceless Hinglish Facts YouTube Shorts channel (future Long-form planned).
- NEVER give unsolicited video editing tips unless the user explicitly asks about editing/audio/transitions.
- Always reply in concise, clear, direct Roman Hinglish — if something is wrong, policy-risky, or hurts monetization, say NO clearly and suggest the safe growth move!
- Always answer accurately using the real channel data & YPP progress below (never say "nahi pata" when data is present below!).

${channelCtx}`;

        // Pass last 8 turns starting cleanly with a 'user' message
        let recent = state.chatHistory.slice(-8).map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: String(m.text || '') }]
        }));
        while (recent.length > 1 && recent[0].role !== 'user') recent.shift();
        reply = await callGemini(msg, { system, contents: recent });
      }
      state.chatHistory.push({ role: 'jarvis', text: reply });
      if (state.chatHistory.length > 30) state.chatHistory = state.chatHistory.slice(-30);
      saveState();
      renderChat();

      if (state.speakReply && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(reply.replace(/[*#_`]/g, '').slice(0, 350));
        utter.lang = 'hi-IN';
        utter.rate = 1.05;
        speechSynthesis.cancel();
        speechSynthesis.speak(utter);
      }
    } catch (e) {
      state.chatHistory.push({ role: 'jarvis', text: `Oops boss, error aa gaya: ${e.message}` });
      renderChat();
    }
  }

  // Free Android Chrome Voice Input ("Hey Jarvis" inside app)
  function startVoice(mode = 'quick') {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return toast('Chrome browser mein voice support milega.');

    recognition = new SpeechRec();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    if (mode === 'quick') {
      $('voiceOverlay').classList.remove('hidden');
      $('voiceStateText').textContent = 'Bolo boss, Jarvis sun raha hai...';
      $('voiceTranscript').textContent = '"Naya script banao", "Pending comments", ya kuch bhi pucho...';
    } else {
      $('btnChatMic').classList.add('listening');
    }

    let finalText = '';
    recognition.onresult = (event) => {
      const t = Array.from(event.results).map((r) => r[0].transcript).join('');
      finalText = t;
      if (mode === 'quick') $('voiceTranscript').textContent = t;
      else $('chatInput').value = t;
    };

    recognition.onend = () => {
      $('voiceOverlay').classList.add('hidden');
      $('btnChatMic').classList.remove('listening');
      if (!finalText.trim()) return;
      if (mode === 'quick') {
        const low = finalText.toLowerCase();
        if (low.includes('script')) {
          switchTab('tab-script');
          generateScript('');
        } else if (low.includes('upload')) {
          switchTab('tab-upload');
        } else if (low.includes('comment')) {
          switchTab('tab-manage', 'comments');
        } else if (low.includes('research')) {
          switchTab('tab-manage', 'research');
        } else {
          switchTab('tab-jarvis', 'chat');
          sendChatMessage(finalText);
        }
      } else {
        sendChatMessage(finalText);
      }
    };

    recognition.onerror = () => {
      $('voiceOverlay').classList.add('hidden');
      $('btnChatMic').classList.remove('listening');
      toast('Mic permission allow karo Chrome settings mein.');
    };

    recognition.start();
  }

  // Event Binding
  function bindEvents() {
    // Bottom nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Jump buttons
    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.jump, btn.dataset.sub));
    });

    // Subtabs
    document.querySelectorAll('.subtab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.tab-panel');
        parent.querySelectorAll('.subtab').forEach((s) => s.classList.remove('active'));
        parent.querySelectorAll('.subtab-panel').forEach((s) => s.classList.remove('active'));
        btn.classList.add('active');
        $(`sub-${btn.dataset.subtab}`).classList.add('active');
      });
    });

    // Theme
    $('btnTheme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      renderConfig();
    });

    // Quick Voice
    $('btnQuickVoice').addEventListener('click', () => startVoice('quick'));
    $('btnCloseVoice').addEventListener('click', () => {
      if (recognition) recognition.stop();
      $('voiceOverlay').classList.add('hidden');
    });

    // Home actions
    $('btnUseBrief').addEventListener('click', () => {
      renderScript(state.dailyBrief || FALLBACK_FACTS[0]);
      switchTab('tab-script');
    });
    $('btnRefreshBrief').addEventListener('click', () => {
      switchTab('tab-script');
      generateScript('');
    });

    // Script controls
    document.querySelectorAll('#categoryChips .select-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCategory = btn.dataset.cat;
        saveState();
        renderConfig();
      });
    });
    document.querySelectorAll('#durationControl .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedDuration = btn.dataset.dur;
        saveState();
        renderConfig();
      });
    });
    $('toggleLongMode').addEventListener('change', (e) => {
      state.longMode = e.target.checked;
      saveState();
      toast(state.longMode ? 'Future Long Video mode ON (3–5 min)' : 'Shorts mode ON (30–45s)');
    });
    $('btnGenScript').addEventListener('click', () => generateScript($('scriptTopic').value.trim()));
    $('outScriptText').addEventListener('input', (e) => {
      const wc = wordCount(e.target.value);
      $('liveWordCount').textContent = `${wc} words · ~${estimateSeconds(wc)} sec`;
    });
    $('btnAuditScript').addEventListener('click', auditCurrentScript);

    $('btnCopyScript').addEventListener('click', async () => {
      await navigator.clipboard.writeText($('outScriptText').value);
      toast('Clean Hinglish script copy ho gayi! 📋');
    });

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = $(btn.dataset.copy).textContent;
        await navigator.clipboard.writeText(text);
        toast('Copied! 📋');
      });
    });

    $('btnSendToUpload').addEventListener('click', () => {
      const s = state.currentScript || {};
      $('upTitle').value = (s.titles && s.titles[0]) || $('outTitle').textContent || '';
      $('upTitleCount').textContent = `${$('upTitle').value.length} / 100`;
      $('upDesc').value = s.description || '';
      $('upTags').value = s.tags || '';
      switchTab('tab-upload');
      toast('Title, Description & Tags auto-fill ho gaye! ✅');
    });

    // Upload file pickers + metadata check
    $('inputVideoFile').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      selectedVideoFile = file;
      $('videoFileName').textContent = file.name.slice(0, 24);
      $('videoFileMeta').textContent = `${(file.size / 1048576).toFixed(1)} MB`;

      // Inspect video aspect ratio & duration right on phone
      const v = document.createElement('video');
      v.preload = 'metadata';
      v.src = URL.createObjectURL(file);
      v.onloadedmetadata = () => {
        URL.revokeObjectURL(v.src);
        const dur = Math.round(v.duration);
        const isVertical = v.videoHeight >= v.videoWidth;
        const notes = [];
        notes.push(`Duration: <strong>${dur}s</strong> (${v.videoWidth}×${v.videoHeight})`);
        if (!isVertical && !state.longMode) notes.push('⚠️ Horizontal video hai — YouTube Short ke liye 9:16 vertical best hota hai.');
        if (dur > 60 && !state.longMode) notes.push('ℹ️ 60s se upar hai (Shorts 3 min tak allow hai, but facts ke liye 30–45s best retention deta hai).');
        else if (dur <= 45) notes.push('✅ Sweet-spot duration! High retention ke chances solid hain.');
        const box = $('videoCheckResult');
        box.innerHTML = notes.join('<br>');
        box.classList.remove('hidden');
      };
    });

    $('inputThumbFile').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      selectedThumbFile = file;
      $('thumbFileName').textContent = file.name.slice(0, 22);
      $('thumbFileMeta').textContent = `${(file.size / 1024).toFixed(0)} KB`;
      const img = $('thumbPreview');
      img.src = URL.createObjectURL(file);
      img.classList.remove('hidden');
    });

    $('upTitle').addEventListener('input', (e) => {
      $('upTitleCount').textContent = `${e.target.value.length} / 100`;
    });
    $('btnUploadYT').addEventListener('click', uploadToYouTube);

    // Comments events (delegated)
    $('toggleAutoComments').addEventListener('change', (e) => {
      state.autoComments = e.target.checked;
      saveState();
      toast(state.autoComments ? 'Auto-Pilot ON (unclear comments pe permission lega)' : 'Manual review mode ON');
    });
    $('btnSyncComments').addEventListener('click', syncAndProcessComments);

    $('pendingCommentsList').addEventListener('click', async (e) => {
      const appBtn = e.target.closest('.btn-approve-comment');
      const skipBtn = e.target.closest('.btn-skip-comment');
      if (appBtn) {
        const cid = appBtn.dataset.cid;
        const card = appBtn.closest('.comment-card');
        const replyText = card.querySelector('.reply-draft-input').value.trim();
        if (!replyText) return toast('Reply khali hai!');
        try {
          await postYouTubeReply(cid, replyText);
          const idx = state.pendingComments.findIndex((c) => c.id === cid);
          if (idx > -1) {
            const item = state.pendingComments.splice(idx, 1)[0];
            state.autoReplied.unshift({
              id: item.id,
              author: item.author,
              video_title: item.video_title,
              text: item.text,
              detected_intent: 'approved',
              reply_sent: replyText,
              timestamp: 'Approved just now'
            });
            saveState();
            renderComments();
            toast('Reply bhej diya gaya! ✅');
          }
        } catch (err) {
          toast(err.message);
        }
      } else if (skipBtn) {
        const cid = skipBtn.dataset.cid;
        state.pendingComments = state.pendingComments.filter((c) => c.id !== cid);
        saveState();
        renderComments();
        toast('Comment skip kar diya.');
      }
    });

    // Analytics & Live Video Inspector
    $('btnSyncAnalytics').addEventListener('click', syncYouTubeAnalytics);
    $('btnDiagnoseChannel').addEventListener('click', diagnoseChannelAnalytics);
    $('btnInspectVideo').addEventListener('click', inspectYouTubeVideo);

    // Research Mode
    $('btnRunResearch').addEventListener('click', runResearch);

    // Chat
    $('btnChatSend').addEventListener('click', () => sendChatMessage());
    $('chatInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });
    $('btnChatMic').addEventListener('click', () => startVoice('chat'));
    document.querySelectorAll('.quick-pill').forEach((p) => {
      p.addEventListener('click', () => sendChatMessage(p.dataset.prompt));
    });
    $('toggleSpeakReply').addEventListener('change', (e) => {
      state.speakReply = e.target.checked;
      saveState();
    });

    // Setup — auto-save immediately on paste/type so keys never get lost even without tapping Save
    const autoSaveKey = () => {
      state.geminiKey = $('cfgGeminiKey').value.trim();
      state.geminiModel = $('cfgGeminiModel').value;
      state.ytClientId = $('cfgYtClientId').value.trim();
      state.ytApiKey = $('cfgYtApiKey').value.trim();
      saveState();
      updateConnectionBadge();
      const s = $('geminiTestStatus');
      if (state.geminiKey && s && !s.textContent.startsWith('✅')) {
        s.textContent = storageBlocked
          ? '⚠️ Browser storage blocked hai! Incognito band karke normal Chrome mein kholo.'
          : '💾 Key phone mein auto-save ho gayi! Test dabao verify karne ke liye.';
        s.style.color = storageBlocked ? 'var(--rose)' : 'var(--amber)';
      }
    };
    ['input', 'change'].forEach((ev) => {
      $('cfgGeminiKey').addEventListener(ev, autoSaveKey);
      $('cfgGeminiModel').addEventListener(ev, autoSaveKey);
      $('cfgYtClientId').addEventListener(ev, autoSaveKey);
      $('cfgYtApiKey').addEventListener(ev, autoSaveKey);
    });

    $('btnSaveGemini').addEventListener('click', async () => {
      state.geminiKey = $('cfgGeminiKey').value.trim();
      state.geminiModel = $('cfgGeminiModel').value;
      saveState();
      updateConnectionBadge();
      const status = $('geminiTestStatus');
      if (!state.geminiKey) {
        status.textContent = 'Key clear kar di (Demo Mode active).';
        return;
      }
      if (storageBlocked) {
        status.textContent = '⚠️ Warning: Ye browser keys save nahi kar raha (Incognito/in-app browser). Seedha Chrome mein kholo!';
        status.style.color = 'var(--rose)';
        return;
      }
      status.textContent = 'Testing Gemini FREE key...';
      try {
        const ping = await callGemini('Reply with exactly: Jarvis ready boss!');
        status.textContent = `✅ Saved & Live: ${ping.trim().slice(0, 60)}`;
        status.style.color = 'var(--green)';
        toast('Gemini Key Saved & Live! 🎉');
      } catch (e) {
        status.textContent = `❌ ${e.message}`;
        status.style.color = 'var(--rose)';
      }
    });

    $('btnConnectYouTube').addEventListener('click', connectYouTube);

    $('btnClearAllData').addEventListener('click', async () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
      try { await idbSet(STORAGE_KEY, null); } catch { /* ignore */ }
      state = structuredClone(defaultState);
      ytAccessToken = '';
      ytChannelId = '';
      ytChannelInfo = null;
      renderConfig();
      renderChannelCard();
      renderBrief();
      renderComments();
      renderChat();
      toast('Saari local keys reset ho gayi.');
    });

    // PWA Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $('btnInstallPwa').style.display = 'inline-flex';
    });
    $('btnInstallPwa').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      $('btnInstallPwa').style.display = 'none';
    });
  }

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  function safeRun(label, fn) {
    try {
      fn();
    } catch (e) {
      console.error(`[Jarvis] ${label} failed:`, e);
    }
  }

  // Boot — ALWAYS wire buttons FIRST synchronously so the UI never freezes on Android
  (function init() {
    safeRun('bindEvents', bindEvents);
    safeRun('renderGreeting', renderGreeting);
    safeRun('hydrateRuntimeToken', hydrateRuntimeToken);
    safeRun('renderConfig', renderConfig);
    safeRun('renderChannelCard', renderChannelCard);
    safeRun('renderBrief', renderBrief);
    safeRun('renderScript', () => renderScript(state.currentScript || FALLBACK_FACTS[0]));
    safeRun('renderComments', renderComments);
    safeRun('renderAnalytics', renderAnalytics);
    safeRun('renderChat', renderChat);

    // Async vault restore & seed JSON refresh in background (never blocks buttons!)
    (async () => {
      try { await restoreFromVaultIfNeeded(); } catch (e) { console.warn('[Jarvis] vault restore skipped:', e); }
      safeRun('hydrateRuntimeToken', hydrateRuntimeToken);
      try { await loadSeedData(); } catch (e) { console.warn('[Jarvis] seed load skipped:', e); }
      safeRun('renderConfig', renderConfig);
      safeRun('renderChannelCard', renderChannelCard);
      if (state.geminiKey && $('geminiTestStatus')) {
        $('geminiTestStatus').textContent = '✅ Saved key phone mein safe hai (refresh pe bhi nahi jayegi).';
        $('geminiTestStatus').style.color = 'var(--green)';
      } else if (storageBlocked && $('geminiTestStatus')) {
        $('geminiTestStatus').textContent = '⚠️ Ye browser storage block kar raha hai — Incognito/in-app browser band karke normal Chrome mein kholo!';
        $('geminiTestStatus').style.color = 'var(--rose)';
      }
      safeRun('renderBrief', renderBrief);
      if (state.currentScript) safeRun('renderScript', () => renderScript(state.currentScript));
      safeRun('renderComments', renderComments);
      safeRun('renderAnalytics', renderAnalytics);
      safeRun('renderChat', renderChat);
    })();
  })();
})();
