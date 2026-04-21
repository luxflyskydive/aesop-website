(function () {
  'use strict';

  const BIZ = {
    name: 'Aesop',
    city: 'Melbourne',
    email: '[CLIENT TO FILL IN — contact email]',
    phone: '[CLIENT TO FILL IN — phone number]',
    hours: '[CLIENT TO FILL IN — customer service hours]',
  };

  const ctx = { lastEntry: null, skinType: null };

  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function kwMatch(n, kw) {
    const nkw = norm(kw);
    if (nkw.length <= 4) {
      const re = new RegExp('(?:^|\\s)' + nkw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:\\s|$)');
      return re.test(n);
    }
    return n.includes(nkw);
  }
  function anyKw(n, arr) { return arr.some(k => kwMatch(n, k)); }

  const KB = [
    { id: 'greet',
      kw: ['hello','hi','hey','good morning','good afternoon','good evening','bonjour','ciao','hola'],
      r: () => { ctx.lastEntry='greet'; return `Hello — welcome to Aesop. ✨\n\nI can help you find the right products for your skin type, answer questions about our formulations, or guide you to your nearest store.\n\nWhat can I help you with today?`; }
    },
    { id: 'thanks',
      kw: ['thank you','thanks','merci','perfect','great','excellent','wonderful','helpful'],
      r: () => { ctx.lastEntry='thanks'; return `My pleasure. Is there anything else I can help you with — skin recommendations, product questions, or store information? 🌿`; }
    },
    { id: 'skin-finder',
      kw: ['my skin type','find product','which product','right product','recommend','what should i use','best for me','skin quiz','discover','help me choose','suitable for','for my skin'],
      r: () => {
        ctx.lastEntry = 'skin-finder';
        return `I'd love to help you find the right formulation. 🌿\n\nCould you tell me a little about your skin? Is it:\n\n• **Dry** — feels tight, flaky, or rough\n• **Oily** — prone to shine, enlarged pores\n• **Combination** — oily T-zone, dry cheeks\n• **Sensitive** — reacts easily, prone to redness\n• **Normal** — generally balanced\n\nYou can also share any specific concerns — acne, ageing, dullness, uneven tone — and I'll tailor my suggestions.`;
      }
    },
    { id: 'dry-skin',
      kw: ['dry skin','dry face','flaky','tight skin','dehydrated','dry and flaky','very dry','rough skin','lacks moisture'],
      r: () => {
        ctx.lastEntry = 'dry-skin'; ctx.skinType = 'dry';
        return `For **dry skin**, the focus is on rich hydration and protecting the moisture barrier. 💧\n\nYou'll benefit from:\n• A **gentle, non-stripping cleanser** — avoid anything with sulphates\n• A **hydrating toner or essence** with hyaluronic acid\n• A **rich facial moisturiser** with emollients like shea or squalane\n• A **nourishing facial oil** for extra care overnight\n\nFrom our range, I'd point you toward:\n- **[CLIENT TO FILL IN — moisturiser recommendation]**\n- **[CLIENT TO FILL IN — facial oil recommendation]**\n- **[CLIENT TO FILL IN — cleanser recommendation]**\n\nWould you like more detail on any of these, or guidance on a full routine? 🌿`;
      }
    },
    { id: 'oily-skin',
      kw: ['oily skin','oily face','shiny skin','greasy','large pores','clogged pores','acne prone','prone to breakouts','excess oil','sebum'],
      r: () => {
        ctx.lastEntry = 'oily-skin'; ctx.skinType = 'oily';
        return `For **oily skin**, balance is the goal — reducing excess sebum without stripping the skin, which can actually trigger more oil production. ⚖️\n\nYou'll benefit from:\n• A **gel or foam cleanser** with salicylic or glycolic acid\n• A **balancing toner** with niacinamide or witch hazel\n• A **lightweight, oil-free moisturiser** — don't skip hydration\n• A **clay mask** once or twice a week for deep pore cleansing\n\nFrom our range:\n- **[CLIENT TO FILL IN — cleanser for oily skin]**\n- **[CLIENT TO FILL IN — balancing toner]**\n- **[CLIENT TO FILL IN — lightweight moisturiser]**\n\nAnything specific you'd like to know more about? 🌿`;
      }
    },
    { id: 'combination-skin',
      kw: ['combination skin','combo skin','oily t zone','oily nose','dry cheeks','mixed skin','different in different areas'],
      r: () => {
        ctx.lastEntry = 'combination-skin'; ctx.skinType = 'combination';
        return `**Combination skin** can be tricky — your T-zone needs balancing while your cheeks need hydration. The key is not to over-treat either zone. 🌿\n\nGeneral guidance:\n• Use a **mild, balanced cleanser** that doesn't dry out the cheeks or over-stimulate the T-zone\n• Apply a **lightweight moisturiser** all over, with a richer one only on drier areas\n• Consider **spot-treating** the T-zone with a mattifying product\n\nFrom our range:\n- **[CLIENT TO FILL IN — balanced cleanser]**\n- **[CLIENT TO FILL IN — lightweight moisturiser]**\n- **[CLIENT TO FILL IN — balancing treatment]**\n\nWould you like a full suggested routine? 🌿`;
      }
    },
    { id: 'sensitive-skin',
      kw: ['sensitive skin','reactive skin','red skin','redness','rosacea','easily irritated','skin reacts','fragrance free','gentle formula','allergic','allergy'],
      r: () => {
        ctx.lastEntry = 'sensitive-skin'; ctx.skinType = 'sensitive';
        return `For **sensitive skin**, simplicity and gentleness are everything. The fewer ingredients, the better — and always patch-test new products. 🌸\n\nKey principles:\n• **Fragrance-free formulations** — synthetic or natural fragrances can both trigger reactions\n• **Calming, minimal ingredient lists** with ingredients like oat, aloe, or calendula\n• **Avoid harsh exfoliants** — if you exfoliate, use a very gentle enzyme-based product\n• **Apply new products one at a time** so you can identify any irritants\n\nFrom our range:\n- **[CLIENT TO FILL IN — gentle cleanser for sensitive skin]**\n- **[CLIENT TO FILL IN — calming moisturiser]**\n- **[CLIENT TO FILL IN — soothing serum]**\n\nIs there a specific concern — rosacea, eczema, post-procedure care — I can refine for? 🌿`;
      }
    },
    { id: 'normal-skin',
      kw: ['normal skin','balanced skin','no specific concern','not dry not oily','healthy skin','good skin'],
      r: () => {
        ctx.lastEntry = 'normal-skin'; ctx.skinType = 'normal';
        return `Lucky you — **normal skin** is balanced and resilient. The goal is simply maintaining that and adding protection. ✨\n\nA simple, effective routine:\n• A **gentle cleanser** morning and evening\n• An **antioxidant serum** (Vitamin C is excellent) in the morning\n• A **moisturiser with SPF** for daytime\n• A **richer moisturiser or overnight mask** a few times a week\n\nFrom our range:\n- **[CLIENT TO FILL IN — daily cleanser]**\n- **[CLIENT TO FILL IN — Vitamin C or antioxidant serum]**\n- **[CLIENT TO FILL IN — moisturiser with SPF or daily moisturiser]**\n\nWould you like me to build out a full suggested daily routine? 🌿`;
      }
    },
    { id: 'routine',
      kw: ['routine','skincare routine','morning routine','evening routine','night routine','daily routine','step by step','how to use','order of products','regimen'],
      r: () => {
        ctx.lastEntry = 'routine';
        const st = ctx.skinType;
        const base = st ? `Based on your **${st} skin**, here's a general framework:` : `Here's a general framework — tell me your skin type for a personalised version:`;
        return `${base}\n\n**Morning:**\n1. Cleanser (gentle)\n2. Toner or essence (optional)\n3. Serum (antioxidant or targeted treatment)\n4. Moisturiser\n5. SPF — always the last step\n\n**Evening:**\n1. Cleanser (double cleanse if you wear makeup)\n2. Treatment / exfoliant (2–3x per week maximum)\n3. Serum\n4. Richer moisturiser or facial oil\n\n**Weekly:**\n• Exfoliant (chemical preferred over physical)\n• Mask suited to your skin type\n\nWould you like me to fill in specific Aesop products for each step? 🌿`;
      }
    },
    { id: 'ingredients',
      kw: ['ingredients','what is in','formulation','plant based','botanical','laboratory','what does it contain','key ingredient','retinol','vitamin c','hyaluronic','niacinamide','salicylic','glycolic','aha','bha','squalane','shea'],
      r: () => {
        ctx.lastEntry = 'ingredients';
        return `Aesop formulations blend **plant-based and laboratory-made ingredients** with equal rigour. 🌿\n\nSome commonly used categories:\n\n• **Hydrating actives** — hyaluronic acid, glycerin, squalane\n• **Antioxidants** — Vitamin C (L-ascorbic acid), Vitamin E, resveratrol\n• **Exfoliants** — AHAs (lactic, glycolic), BHAs (salicylic acid)\n• **Calming botanicals** — aloe vera, calendula, oat extract\n• **Barrier support** — ceramides, fatty acids, niacinamide\n\nFor specific ingredient lists on individual products, I'd recommend checking the product packaging or speaking with our in-store team — they can advise in detail.\n\nIs there a specific ingredient or concern you'd like to explore? 🌿`;
      }
    },
    { id: 'spf-sunscreen',
      kw: ['spf','sunscreen','sun protection','uv','solar','sun damage','photoageing'],
      r: () => {
        ctx.lastEntry = 'spf-sunscreen';
        return `**SPF is the single most important step in any skincare routine.** UV exposure is the leading cause of premature skin ageing and uneven tone. ☀️\n\nAesop offers:\n- **[CLIENT TO FILL IN — SPF product name and SPF rating]**\n\nGeneral guidance:\n• Use **SPF 30 minimum** daily, SPF 50 in high UV conditions\n• Apply as the final step of your morning routine\n• Reapply every 2 hours if outdoors\n• SPF counts even on cloudy days and indoors near windows\n\nWould you like a broader morning routine suggestion? 🌿`;
      }
    },
    { id: 'ageing',
      kw: ['ageing','aging','anti age','anti-age','fine lines','wrinkles','collagen','firmness','sagging','mature skin','over 40','older skin','age spots'],
      r: () => {
        ctx.lastEntry = 'ageing';
        return `For **mature or ageing-concerned skin**, the most evidence-backed ingredients are retinoids, Vitamin C, and peptides — combined with rigorous sun protection. ✨\n\nA targeted anti-ageing approach:\n• **SPF daily** — prevents further UV-related ageing\n• **Vitamin C serum** in the morning for brightness and collagen support\n• **Retinol or retinoid** in the evening (start gently, 2–3x per week)\n• **Peptide moisturiser** to support elasticity\n• **Hydration** — dehydrated skin accentuates fine lines\n\nFrom our range:\n- **[CLIENT TO FILL IN — anti-ageing treatment]**\n- **[CLIENT TO FILL IN — firming serum or moisturiser]**\n\nWould you like a full suggested routine? 🌿`;
      }
    },
    { id: 'body',
      kw: ['body wash','shower gel','body lotion','body cream','body care','body scrub','exfoliate body','hand cream','hand wash','body oil'],
      r: () => {
        ctx.lastEntry = 'body';
        return `Our **body care range** covers cleansing, exfoliation, and hydration. 🌿\n\nHighlights:\n- **[CLIENT TO FILL IN — body wash name]** — [CLIENT TO FILL IN — description]\n- **[CLIENT TO FILL IN — body scrub name]** — [CLIENT TO FILL IN — description]\n- **[CLIENT TO FILL IN — body moisturiser name]** — [CLIENT TO FILL IN — description]\n- **[CLIENT TO FILL IN — hand wash / hand cream]** — [CLIENT TO FILL IN — description]\n\nIs there a specific body care need I can help with? 🌿`;
      }
    },
    { id: 'hair',
      kw: ['shampoo','conditioner','hair care','hair product','scalp','hair treatment','hair mask','hair oil','hair serum','dry hair','oily hair','fine hair','thick hair'],
      r: () => {
        ctx.lastEntry = 'hair';
        return `Our **hair care range** is formulated for a range of hair types and scalp conditions. 🌿\n\nKey products:\n- **[CLIENT TO FILL IN — shampoo name]** — [CLIENT TO FILL IN — description, best for which hair type]\n- **[CLIENT TO FILL IN — conditioner name]** — [CLIENT TO FILL IN — description]\n- **[CLIENT TO FILL IN — hair treatment or mask]** — [CLIENT TO FILL IN — description]\n\nCould you tell me a little about your hair type? That will help me point you to the right formulation.`;
      }
    },
    { id: 'fragrance',
      kw: ['fragrance','perfume','scent','eau de parfum','cologne','smell','notes','parfum'],
      r: () => {
        ctx.lastEntry = 'fragrance';
        return `Aesop's **fragrance collection** is an extension of the same philosophy that guides our skincare — thoughtful, precise, with complex and lingering character. 🌸\n\nOur range includes:\n- **[CLIENT TO FILL IN — fragrance names and brief scent profiles]**\n\nFragrance is deeply personal. If you're unsure where to start, our in-store consultants can guide you through the collection. You can find your nearest store on our [Stores page](contact.html).\n\nWould you like any other information? 🌿`;
      }
    },
    { id: 'store',
      kw: ['store','stockist','shop','where to buy','find a store','nearest store','location','where are you','visit','open','opening hours','hours'],
      r: () => {
        ctx.lastEntry = 'store';
        return `You can find Aesop stores in cities across the world. 🗺️\n\nFor full store locations and opening hours, visit our **[Stores page](contact.html)**.\n\nOur Melbourne flagship:\n📍 **[CLIENT TO FILL IN — address]**\n🕐 **[CLIENT TO FILL IN — hours]**\n\nIs there a specific city I can help you check? 🌿`;
      }
    },
    { id: 'price',
      kw: ['how much','price','cost','what does it cost','expensive','afford','budget','cheapest','most expensive','value','worth'],
      r: () => {
        ctx.lastEntry = 'price';
        return `Aesop products are positioned as **luxury skincare formulations** — priced to reflect the quality of ingredients and the rigour of formulation. 💎\n\nPrices vary by product type and size:\n- **Cleansers** — from approximately [CLIENT TO FILL IN]\n- **Serums & treatments** — from approximately [CLIENT TO FILL IN]\n- **Moisturisers** — from approximately [CLIENT TO FILL IN]\n- **Body care** — from approximately [CLIENT TO FILL IN]\n\nFor current pricing, visit our [Products page](products.html) or speak with our team at **${BIZ.phone}**. 🌿`;
      }
    },
    { id: 'contact',
      kw: ['contact','email','phone','call','get in touch','reach you','customer service','support','help'],
      r: () => {
        ctx.lastEntry = 'contact';
        return `We're here to help. 🌿\n\n📧 **Email:** ${BIZ.email}\n📞 **Phone:** ${BIZ.phone}\n🕐 **Hours:** ${BIZ.hours}\n\nYou can also fill in our [contact form](contact.html) and our team will respond as soon as possible.\n\nIs there something specific I can answer right now? 🌿`;
      }
    },
    { id: 'about',
      kw: ['about aesop','who are you','what is aesop','your story','history','founded','when was','where is','brand story','melbourne brand'],
      r: () => {
        ctx.lastEntry = 'about';
        return `Aesop is a luxury skincare brand founded in **Melbourne, Australia**. 🌿\n\nOur founding principle is simple: to formulate skin, hair and body care products of the finest quality, blending plant-based and laboratory-made ingredients with equal rigour and respect.\n\nEvery store is individually designed in collaboration with local architects, and every product is the result of deep research and refusal to compromise.\n\nRead our full story on the [About page](about.html). Is there anything specific you'd like to know? 🌿`;
      }
    },
    { id: 'sustainability',
      kw: ['sustainable','sustainability','environment','eco','recycled','refill','refillable','packaging','carbon','ethical','vegan','cruelty free','animal testing'],
      r: () => {
        ctx.lastEntry = 'sustainability';
        return `[CLIENT TO FILL IN — Aesop's sustainability commitments, refill program details, packaging materials, cruelty-free/vegan status, carbon commitments]\n\nFor full details, please visit the [About page](about.html) or contact our team at **${BIZ.email}**. 🌿`;
      }
    },
    { id: 'fallback-product',
      kw: ['product','products','range','collection','what do you sell','what do you offer','catalogue'],
      r: () => {
        ctx.lastEntry = 'fallback-product';
        return `Our range spans **skin care, body care, hair care, fragrance, and home**. 🌿\n\nI can help you navigate the collection if you share:\n• Your skin type (dry, oily, combination, sensitive, or normal)\n• Any specific concerns (ageing, acne, sensitivity, dullness)\n• The category you're most interested in (skin, body, hair)\n\nOr browse the full range on our [Products page](products.html).`;
      }
    },
  ];

  function getResponse(input) {
    const n = norm(input);
    for (const entry of KB) {
      if (anyKw(n, entry.kw)) return entry.r();
    }
    if (ctx.lastEntry && anyKw(n, ['tell me more','more details','go on','explain','what else','continue','more about','more info'])) {
      return `I'd love to tell you more — could you be a little more specific? For example:\n• "Tell me more about dry skin care"\n• "More about your ingredients"\n• "What products for sensitive skin?"\n\nOr feel free to ask anything about our range. 🌿`;
    }
    return `I'm here to help with product discovery and skin advice. 🌿\n\nTry asking me:\n• _"Which products suit dry skin?"_\n• _"What's your morning skincare routine?"_\n• _"Tell me about your body care range"_\n\nOr contact us at **${BIZ.phone}** — our team is always happy to help.`;
  }

  function md(t) {
    return t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" style="color:var(--warm,#b89a5e);text-decoration:underline">$1</a>').replace(/_(.+?)_/g,'<em>$1</em>').replace(/•/g,'<span style="color:var(--warm,#b89a5e)">•</span>').replace(/\n/g,'<br>');
  }

  function render() {
    const style = document.createElement('style');
    style.textContent = `
      #cb-btn{position:fixed;bottom:1.5rem;right:1.5rem;z-index:9998;width:54px;height:54px;border-radius:50%;background:#1a1916;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(26,25,22,.3);transition:transform .2s,box-shadow .2s}
      #cb-btn:hover{transform:scale(1.08);box-shadow:0 6px 28px rgba(26,25,22,.4)}
      #cb-btn svg{width:22px;height:22px;fill:none;stroke:#faf8f4;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:opacity .2s}
      #cb-bubble{position:fixed;bottom:5.5rem;right:1.5rem;z-index:9997;background:#1a1916;color:#faf8f4;padding:.75rem 1.1rem;font-family:'Lato',sans-serif;font-size:.82rem;font-weight:300;max-width:220px;line-height:1.6;opacity:0;transform:translateY(4px);transition:opacity .3s,transform .3s;pointer-events:none;letter-spacing:.02em}
      #cb-bubble.show{opacity:1;transform:translateY(0)}
      #cb-win{position:fixed;bottom:6rem;right:1.5rem;z-index:9997;width:360px;max-width:calc(100vw - 2rem);background:#f0ebe2;border:1px solid rgba(26,25,22,.12);box-shadow:0 12px 48px rgba(26,25,22,.2);display:flex;flex-direction:column;transform:scale(.95) translateY(10px);opacity:0;pointer-events:none;transition:all .3s cubic-bezier(.4,0,.2,1)}
      #cb-win.open{transform:scale(1) translateY(0);opacity:1;pointer-events:all}
      #cb-head{background:#1a1916;padding:1rem 1.2rem;display:flex;align-items:center;justify-content:space-between}
      #cb-head-info{display:flex;align-items:center;gap:.75rem}
      #cb-avatar{width:36px;height:36px;border-radius:50%;background:#2d2b27;display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:300;color:#faf8f4}
      #cb-head-name{font-family:'Lato',sans-serif;font-size:.82rem;font-weight:300;letter-spacing:.1em;text-transform:uppercase;color:#faf8f4}
      #cb-head-status{font-size:.68rem;color:rgba(250,248,244,.45);letter-spacing:.08em}
      #cb-close{background:none;border:none;cursor:pointer;color:rgba(250,248,244,.5);font-size:1.2rem;padding:4px 6px;line-height:1;transition:color .2s}
      #cb-close:hover{color:#faf8f4}
      #cb-msgs{flex:1;overflow-y:auto;padding:1rem;display:flex;flex-direction:column;gap:.75rem;max-height:340px;min-height:240px}
      .cb-msg{max-width:85%;padding:.75rem 1rem;font-family:'Lato',sans-serif;font-size:.82rem;font-weight:300;line-height:1.75;animation:cbfade .25s ease}
      .cb-msg.bot{background:#fff;border:1px solid rgba(26,25,22,.08);align-self:flex-start;color:#1a1916}
      .cb-msg.user{background:#1a1916;color:#faf8f4;align-self:flex-end}
      @keyframes cbfade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
      .cb-typing{display:flex;gap:4px;align-items:center;padding:.75rem 1rem;background:#fff;border:1px solid rgba(26,25,22,.08);align-self:flex-start;width:60px}
      .cb-typing span{width:6px;height:6px;border-radius:50%;background:#b89a5e;animation:cbbounce 1.2s infinite ease-in-out}
      .cb-typing span:nth-child(2){animation-delay:.2s}.cb-typing span:nth-child(3){animation-delay:.4s}
      @keyframes cbbounce{0%,80%,100%{transform:scale(.7);opacity:.5}40%{transform:scale(1);opacity:1}}
      #cb-foot{padding:.75rem 1rem;border-top:1px solid rgba(26,25,22,.1);display:flex;gap:.6rem;background:#f0ebe2}
      #cb-input{flex:1;padding:.65rem .9rem;background:#fff;border:1px solid rgba(26,25,22,.16);font-family:'Lato',sans-serif;font-size:16px;font-weight:300;color:#1a1916;outline:none;transition:border-color .2s;resize:none}
      #cb-input:focus{border-color:rgba(26,25,22,.4)}
      #cb-send{padding:.65rem 1.1rem;background:#1a1916;color:#faf8f4;border:none;cursor:pointer;font-family:'Lato',sans-serif;font-size:.65rem;letter-spacing:.14em;text-transform:uppercase;transition:opacity .2s;min-width:44px;min-height:44px}
      #cb-send:hover{opacity:.8}
      @media(max-width:420px){#cb-win{width:calc(100vw - 1.5rem);right:.75rem;bottom:5rem}#cb-btn{right:.75rem}}
    `;
    document.head.appendChild(style);

    const btn = document.createElement('button');
    btn.id = 'cb-btn';
    btn.setAttribute('aria-label', 'Open chat');
    btn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`;
    document.body.appendChild(btn);

    const bubble = document.createElement('div');
    bubble.id = 'cb-bubble';
    bubble.textContent = 'Find your perfect skincare routine ✨';
    document.body.appendChild(bubble);

    const win = document.createElement('div');
    win.id = 'cb-win';
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', 'Aesop chat');
    win.innerHTML = `
      <div id="cb-head">
        <div id="cb-head-info">
          <div id="cb-avatar">A</div>
          <div><div id="cb-head-name">Aesop</div><div id="cb-head-status">Skincare advisor · Online</div></div>
        </div>
        <button id="cb-close" aria-label="Close chat">✕</button>
      </div>
      <div id="cb-msgs"></div>
      <div id="cb-foot">
        <textarea id="cb-input" rows="1" placeholder="Ask about skin type, products…" aria-label="Message"></textarea>
        <button id="cb-send">Send</button>
      </div>`;
    document.body.appendChild(win);

    const msgs = win.querySelector('#cb-msgs');
    const input = win.querySelector('#cb-input');
    let isOpen = false, scrollY = 0;

    function addMsg(text, from) {
      const d = document.createElement('div');
      d.className = 'cb-msg ' + from;
      d.innerHTML = from === 'bot' ? md(text) : text.replace(/</g,'&lt;');
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
    }
    function showTyping() {
      const t = document.createElement('div');
      t.className = 'cb-typing';
      t.innerHTML = '<span></span><span></span><span></span>';
      msgs.appendChild(t);
      msgs.scrollTop = msgs.scrollHeight;
      return t;
    }
    let lastSent = 0;
    function send() {
      if (Date.now() - lastSent < 1000) return;
      const raw = input.value.trim();
      if (!raw) return;
      lastSent = Date.now();
      addMsg(raw, 'user');
      input.value = '';
      input.style.height = 'auto';
      const typing = showTyping();
      setTimeout(() => {
        typing.remove();
        addMsg(getResponse(raw), 'bot');
      }, 700 + Math.random() * 400);
    }

    btn.addEventListener('click', () => {
      isOpen = !isOpen;
      win.classList.toggle('open', isOpen);
      bubble.classList.remove('show');
      if (isOpen && msgs.children.length === 0) {
        setTimeout(() => addMsg(getResponse('hello'), 'bot'), 200);
      }
    });
    win.querySelector('#cb-close').addEventListener('click', () => { isOpen = false; win.classList.remove('open'); });
    win.querySelector('#cb-send').addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 80) + 'px'; });

    setTimeout(() => { bubble.classList.add('show'); setTimeout(() => bubble.classList.remove('show'), 7000); }, 2500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
