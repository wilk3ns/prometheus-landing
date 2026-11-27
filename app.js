(() => {
  'use strict';

  /* ========================================================================
     TRILINGUAL COPY (EN DEFAULT · NATURAL BAKU AZ · CLEAN RU)
     ======================================================================== */
  const COPY = {
    en: {
      pageTitle: "prometheus. — Someone's finally simplifying admissions.",
      skip: 'Skip to content',
      nav: {
        how: 'How it works',
        pricing: 'Pricing',
        faq: 'FAQ',
        login: 'Log in'
      },
      cta: {
        getStarted: 'Get started'
      },
      hero: {
        tag1: 'FREE 4-MIN CALL',
        tag2: '0% AGENCY COMMISSION',
        title: "SOMEONE'S FINALLY SIMPLIFYING ADMISSIONS.",
        sub: 'Prometheus is your personal AI admissions agent — matching you to top global universities and guiding every application.',
        silent: 'OR TRY SILENT CHAT',
        bubble1: 'Great news! Politecnico di Milano & University of Warsaw match your GPA and budget. Want your full roadmap?',
        bubble2: 'Yes, show me.',
        uniLabel: 'MATCHING STUDENTS TO TOP GLOBAL UNIVERSITIES'
      },
      dual: {
        why: "WHY IT'S A MATCH",
        tab1: 'Just exploring',
        tab2: 'Ready to apply',
        states: {
          exploring: {
            title: "If you're just exploring…",
            sub: 'Talk to Prometheus for 4 minutes. See where you actually stand — no pressure, no spam, no agency sales calls.',
            logo: './assets/universities/polimi.svg',
            logoAlt: 'Politecnico di Milano',
            logoSeal: false,
            status: 'Eligible',
            degree: 'MSc Computer Science',
            uni: 'Politecnico di Milano · Milan, Italy',
            pill1: '€0–€150/yr tuition',
            pill2: 'English-taught',
            pill3: 'DSU Scholarship',
            c1: 'Your GPA meets 2027 entry rules',
            c2: 'No entrance exam required',
            c3: 'Direct public university portal',
            intake: 'Fall 2027 intake',
            fee: '€95 flat fee'
          },
          ready: {
            title: '…or ready to apply now.',
            sub: 'Upload your documents once, catch every error before deadlines, and submit straight through each official portal.',
            logo: './assets/universities/warsaw.svg',
            logoAlt: 'University of Warsaw',
            logoSeal: true,
            status: 'Eligible',
            degree: 'BSc Computer Science',
            uni: 'University of Warsaw · Warsaw, Poland',
            pill1: '€2,000/yr tuition',
            pill2: '11-year Attestat ✓',
            pill3: 'Co-Pilot ready',
            c1: '11-year school diploma accepted directly',
            c2: 'Documents verified for Polish portal',
            c3: 'Your email & login stay 100% yours',
            intake: 'Fall 2027 intake',
            fee: '€72 flat fee'
          }
        }
      },
      how: {
        title: 'How it works',
        tablistLabel: 'How Prometheus works',
        s1Title: '4-minute voice chat',
        s1Desc: 'Tell Prometheus your grades, diploma, and budget in EN, AZ, or RU.',
        s2Title: 'Get honest matches',
        s2Desc: 'We show only universities you actually qualify for — no guesswork.',
        s3Title: 'Zero document errors',
        s3Desc: 'Upload once. We check every certificate and format PDFs for you.',
        s4Title: 'Apply in your browser',
        s4Desc: 'Co-Pilot fills the forms beside you. You keep your logins and click Submit.',
        details: [
          {
            kicker: '01 / 04 · 4-MINUTE VOICE CHAT',
            badge: 'Avg. 4 min · Voice or Silent',
            lead: 'No 20-page forms or sales calls — one natural conversation maps your real academic profile and budget.',
            bullets: [
              'Switch to silent text chat anytime; no credit card required',
              'Auto-converts 11-year Attestat, IB, A-Levels, and local GPAs',
              'Sends a clear summary to WhatsApp or Telegram for you and your parents'
            ]
          },
          {
            kicker: '02 / 04 · HONEST MATCHES',
            badge: 'Official Rules · No Fake %',
            lead: 'Every match is checked against official university rules — so you never waste non-refundable portal fees on ineligible programs.',
            bullets: [
              'Catches 11-year Attestat and Foundation rules before you apply',
              'Every requirement links straight to the university’s official admissions page',
              '0% university commissions — merit and budget only, never paid partners'
            ]
          },
          {
            kicker: '03 / 04 · ZERO DOCUMENT ERRORS',
            badge: 'Auto-Checks Stamps & PDFs',
            lead: 'Strong applicants get rejected for expired passports or wrong PDF formats — AI catches every technical flaw before submission.',
            bullets: [
              'One unified checklist across all chosen universities — upload each file once',
              'Verifies passport expiry, Hague e-Apostille stamps, translations & test scores',
              'Auto-merges, renames, and compresses PDFs to exact portal size limits'
            ]
          },
          {
            kicker: '04 / 04 · APPLY IN YOUR BROWSER',
            badge: '0 Passwords Shared',
            lead: 'Agencies lock you out of your own applications. Co-Pilot works inside your browser so you own every login, email, and final click.',
            bullets: [
              'Side-by-side autofill on Uni-Assist, Universitaly, and direct global portals',
              'Uses your own email and logins — zero password sharing, ever',
              'You click final Submit; university replies stream to WhatsApp/Telegram 24/7'
            ]
          }
        ]
      },
      control: {
        title: 'Control your own journey',
        c1Title: 'Zero agency commissions',
        c1Desc: 'We never push expensive private schools for a cut.',
        c2Title: 'Your passwords stay yours',
        c2Desc: 'Applications happen in your own browser, under your own email.',
        c3Title: 'No 4,000 AZN retainers',
        c3Desc: 'Pay a simple flat fee per university, starting at €49.',
        c4Title: '100% swap protection',
        c4Desc: 'Change your mind or fail a rule check? Swap free or get refunded.'
      },
      proof: {
        title: 'Students who have Prometheus by their side',
        featTag: 'ADMITTED TO MILAN',
        featQuote: '“I spoke with Prometheus for 4 minutes. Instead of paying an agency 3,500 AZN, I saw my exact matches, fixed my documents in one weekend, and submitted to Milan and Warsaw myself.”',
        featName: 'Leyla M.',
        featUni: 'Politecnico di Milano',
        q1: '“I thought an 11-year Attestat blocked Europe. It found Warsaw and Debrecen in minutes.”',
        a1: 'Tural R. · Warsaw',
        q2: '“Caught a missing transcript stamp before I even uploaded to Bologna.”',
        a2: 'Nargiz A. · Bologna',
        q3: '“My daughter sent me one link. I paid from my phone and saw every receipt.”',
        a3: 'Sevinj H. · Parent, Baku',
        q4: '“Co-Pilot filled out the entire German portal while I checked every field myself.”',
        a4: 'Murad K. · TU Munich',
        q5: '“Spoke in Azerbaijani during the call. Zero sales pressure, just real numbers.”',
        a5: 'Aysel G. · ITU',
        q6: '“Kept my own Gmail and logins the whole time. No chasing an agent for updates.”',
        a6: 'Farid M. · Debrecen',
        stat1: 'STARTING PER APPLICATION',
        stat2Val: '4 min',
        stat2: 'FREE ELIGIBILITY CALL',
        stat3: 'AGENCY COMMISSION'
      },
      pricing: {
        eyebrow: 'TRANSPARENT PRICING',
        line1: 'Skip the 4,000 AZN agency.',
        line2: 'Pay only per university.',
        sub: 'Bundle 3+ applications for 10% off — or send a 1-tap checkout link straight to your parent.',
        c1Kicker: 'DIRECT PUBLICS',
        c1Title: 'Turkey, Poland & Hungary',
        c1Sub: '11-year Attestat accepted directly',
        c1B1: 'Eligibility & GPA conversion verified',
        c1B2: 'Full document & PDF error check',
        c1B3: 'Browser Co-Pilot + free uni swap',
        c1FootL: 'Per university',
        c1FootR: '≈ 92–135 AZN',
        c2Title: 'Smart Bundle',
        c2Badge: 'Save ~3,500 AZN',
        c2Azn: '≈ 405 AZN · 3-uni example (10% off)',
        c2Vs: 'vs. 4,000 AZN agency retainer',
        c2R1: '1× Top EU Public (Italy / Germany)',
        c2R2: '2× Direct Public (Poland / Hungary)',
        c2R3: '10% Smart Bundle discount',
        c2B1: 'Upload documents once for all 3–4 portals',
        c2B2: '1-tap WhatsApp / Telegram parent checkout',
        c2B3: '100% swap protection if rules or plans change',
        c2Cta: 'Build your shortlist',
        c3Kicker: 'TOP EU PUBLICS',
        c3Title: 'Italy & Germany',
        c3Sub: 'Tuition-free & DSU grant portals',
        c3B1: 'Uni-Assist, Universitaly & CIMEA rules',
        c3B2: 'Hague e-Apostille & DSU grant check',
        c3B3: 'Browser Co-Pilot + free uni swap',
        c3FootL: 'Per university',
        c3FootR: '≈ 178 AZN',
        footnote: 'Turkey €49 · Poland & Hungary €72 · Italy & Germany €95 · Official university portal fees are always paid directly to the university.'
      },
      faq: {
        title: 'FAQ',
        q1: 'What happens during the 4-minute call?',
        a1: 'Prometheus asks a few quick questions about your diploma, grades, language level, and budget — in English, Azerbaijani, or Russian. Right after, you see your honest shortlist of universities you actually qualify for.',
        q2: 'Can I apply abroad with an 11-year school diploma?',
        a2: 'Yes. While countries like Italy and Germany require 12 years of schooling (or 1 year of university), top public universities in Poland, Hungary, and Turkey accept an 11-year Attestat directly. Prometheus filters these rules automatically.',
        q3: 'Do I ever have to share my university portal passwords?',
        a3: 'Never. Every application is created with your own email inside your own browser. Our Co-Pilot helps fill each form beside you, and you are always the one who clicks Submit.',
        q4: 'How is Prometheus different from a traditional agency?',
        a4: 'Traditional agencies charge 3,000–4,000 AZN retainers and earn hidden commissions from private colleges. Prometheus charges a flat fee per public university starting at €49, takes zero commission, and keeps you in full control.',
        q5: 'Can my parent pay for my applications from their phone?',
        a5: 'Yes. Once you pick your universities, tap one button to send a clear checkout link via WhatsApp or Telegram. Your parent sees the exact list and pays securely from their own phone in seconds.',
        q6: 'What if a university turns out to be ineligible after I pay?',
        a6: "You're 100% covered. If a rule changes or your document check flags an unexpected blocker, you can swap to another matched university for free or request a full refund for that slot."
      },
      coming: {
        title: 'Coming soon',
        sub: 'BEYOND ACCEPTANCE · 2027 ROADMAP',
        c1: 'Scholarship matching',
        c1Grant2: 'Full tuition',
        c1Desc: 'Auto-pairs your shortlist with DSU, DAAD, and national grants you actually qualify for — with exact income & deadline rules.',
        c2: 'Visa roadmap',
        c2N1: 'Blocked acct',
        c2N2: 'Apostille',
        c2N3: 'Embassy',
        c2Desc: 'Post-acceptance checklist from blocked account and insurance to embassy booking — zero missed consulate slots.',
        c3: 'Student community',
        c3Desc: 'Meet accepted students heading to your exact city & campus — split housing, travel together, and ask alumni who already made it.'
      },
      bottomCta: {
        line1: 'Nothing to lose.',
        line2: 'Your future to gain.',
        sub: 'Your future deserves real clarity — not outdated agency spreadsheets.',
        meta: 'Free 4-min call · No credit card · EN / AZ / RU'
      },
      footer: {
        product: 'Product',
        company: 'Company',
        follow: 'Follow us',
        about: 'About',
        parents: 'For Parents',
        contact: 'Contact us',
        copy: '© 2026 Prometheus. All rights reserved.',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service'
      },
      modal: {
        tabVoice: 'Voice Call',
        tabChat: 'Silent Chat',
        closeLabel: 'Close modal',
        modeVoiceLive: 'Prometheus Voice · Ready in EN, AZ, RU',
        modeChatLive: 'Silent Text Mode · Same verified 2027 rules',
        step1Title: 'What degree are you aiming for?',
        step1Meta: 'Takes 15 seconds · Filters real public university entry rules.',
        step2Title: 'What is your current diploma?',
        step2Meta: 'Matches against official 2027 Attestat & ECTS rules.',
        back: '← Back',
        resultsTitle: 'Your sample shortlist',
        resultsMeta: '3 verified public matches · 0% agency commission',
        saveAndSignIn: 'Sign in to save shortlist',
        changeDiploma: '← Change diploma',
        reset: 'Start over',
        authMatchesPill: '3 verified matches ready',
        authModeVoice: 'FREE 4-MIN CALL',
        authModeChat: 'SILENT CHAT',
        authTitleVoice: 'Sign in to save & unlock your call',
        authTitleChat: 'Sign in to save & open silent chat',
        authTitleLogin: 'Welcome back',
        authMetaVoice: 'One tap with Google or Apple — your shortlist stays private and ready.',
        authMetaChat: 'One tap with Google or Apple — continue in silent chat with your shortlist saved.',
        authMetaLogin: 'Sign in to open your saved shortlist, documents, and 4-minute AI call.',
        authGoogle: 'Continue with Google',
        authApple: 'Continue with Apple',
        authConnectingGoogle: 'Connecting to Google…',
        authConnectingApple: 'Connecting to Apple…',
        authNote: 'Private by default · Zero spam · Zero agency calls',
        authBack: '← Back to shortlist',
        authBackToStart: 'Preview my matches first →',
        readyTitleVoice: 'You’re signed in and ready',
        readyTitleChat: 'You’re signed in — chat is ready',
        readyMetaVoice: 'Your free 4-minute AI eligibility call is unlocked. Start whenever you’re ready.',
        readyMetaChat: 'Your private silent chat is unlocked. Start whenever you’re ready.',
        readyStudentName: 'Leyla Mammadova',
        readyVerifiedVia: 'Verified via {provider}',
        readySwitchAccount: 'Switch',
        readySavedIntake: '3 verified matches saved',
        readySavedLogin: 'Profile & saved matches synced',
        readyConsoleTagVoice: 'PROMETHEUS VOICE · LIVE READY',
        readyConsoleSubVoice: '4-minute eligibility call · EN, AZ, or RU · No credit card',
        readyConsoleTagChat: 'SILENT CHAT · READY',
        readyConsoleSubChat: 'Type at your own pace · Same verified 2027 rules',
        startCall: 'Start 4-minute call',
        startChat: 'Start silent chat',
        openChatLogin: 'Open silent chat',
        launchingCall: 'Connecting to 4-min call…',
        launchingChat: 'Opening silent chat…',
        liveNoteVoice: 'Connected — your live 4-minute Prometheus call session opens next in the onboarding workspace.',
        liveNoteChat: 'Connected — your silent chat workspace opens next with your saved shortlist.',
        readyReset: 'Preview different matches',
        degrees: [
          { id: 'bachelor', icon: 'bachelor', label: "Bachelor's degree", sub: 'Undergraduate study in English' },
          { id: 'master', icon: 'master', label: "Master's degree", sub: 'Postgraduate public universities' }
        ],
        diplomas: {
          bachelor: [
            { id: 'attestat11', icon: 'diploma', label: '11-year school Attestat', sub: 'Direct entry in Poland, Hungary & Turkey' },
            { id: 'twelveYear', icon: 'globe', label: '12-year / IB / A-Level / 1 yr uni', sub: 'Unlocks Italy & Germany too' }
          ],
          master: [
            { id: 'bachelorDone', icon: 'diploma', label: "University Bachelor's (or final year)", sub: 'Direct entry across Italy, Germany & Poland' },
            { id: 'bachelorSwitch', icon: 'globe', label: 'Switching to a related field', sub: 'Checks ECTS credit rules automatically' }
          ]
        },
        matches: {
          attestat11: [
            { uni: 'University of Warsaw', logo: './assets/universities/warsaw.svg', meta: 'Poland · English BSc · Direct 11-yr entry', fee: '€72' },
            { uni: 'University of Debrecen', logo: './assets/universities/debrecen.png', meta: 'Hungary · Public · Stipendium eligible', fee: '€72' },
            { uni: 'Istanbul Technical University', logo: './assets/universities/itu.svg', meta: 'Turkey · Top public engineering', fee: '€49' }
          ],
          twelveYear: [
            { uni: 'Politecnico di Milano', logo: './assets/universities/polimi.svg', meta: 'Italy · €0–€150/yr with DSU grant', fee: '€95' },
            { uni: 'University of Bologna', logo: './assets/universities/bologna.svg', meta: 'Italy · English-taught public degree', fee: '€95' },
            { uni: 'University of Warsaw', logo: './assets/universities/warsaw.svg', meta: 'Poland · Direct public portal', fee: '€72' }
          ],
          bachelorDone: [
            { uni: 'Politecnico di Milano', logo: './assets/universities/polimi.svg', meta: 'Italy · MSc · No entrance exam', fee: '€95' },
            { uni: 'TU Munich', logo: './assets/universities/tum.svg', meta: 'Germany · Public · Top EU engineering', fee: '€95' },
            { uni: 'University of Bologna', logo: './assets/universities/bologna.svg', meta: 'Italy · DSU scholarship eligible', fee: '€95' }
          ],
          bachelorSwitch: [
            { uni: 'University of Bologna', logo: './assets/universities/bologna.svg', meta: 'Italy · Flexible ECTS bridge rules', fee: '€95' },
            { uni: 'University of Warsaw', logo: './assets/universities/warsaw.svg', meta: 'Poland · English MSc · Clear syllabus check', fee: '€72' },
            { uni: 'University of Debrecen', logo: './assets/universities/debrecen.png', meta: 'Hungary · Public English track', fee: '€72' }
          ]
        }
      }
    },

    az: {
      pageTitle: 'prometheus. — Nəhayət ki, xaricdə təhsil asanlaşır.',
      skip: 'Əsas məzmuna keç',
      nav: {
        how: 'Necə işləyir',
        pricing: 'Qiymətlər',
        faq: 'Suallar',
        login: 'Daxil ol'
      },
      cta: {
        getStarted: 'Başla'
      },
      hero: {
        tag1: 'PULSUZ 4 DƏQİQƏLİK ZƏNG',
        tag2: '0% ŞİRKƏT KOMİSSİYASI',
        title: 'NƏHAYƏT Kİ, XARİCDƏ TƏHSİL ASANLAŞIR.',
        sub: 'Prometheus xaricdə təhsil üzrə şəxsi AI agentindir — səni aparıcı xarici universitetlərə uyğunlaşdırır və hər müraciətdə yanında olur.',
        silent: 'VƏ YA SƏSSİZ ÇATI SINA',
        bubble1: 'Əla xəbər! Politecnico di Milano və Varşava Universiteti sənin qiymətlərinə və büdcənə uyğundur. Tam yol xəritəni görək?',
        bubble2: 'Bəli, göstər.',
        uniLabel: 'APARICI XARİCİ UNİVERSİTETLƏRƏ UYĞUNLAŞDIRMA'
      },
      dual: {
        why: 'NİYƏ UYĞUNDUR',
        tab1: 'Hələ araşdırıram',
        tab2: 'Müraciətə hazıram',
        states: {
          exploring: {
            title: 'Hələ sadəcə araşdırırsansa…',
            sub: 'Prometheus ilə 4 dəqiqə danış. Real şanslarını gör — təzyiqsiz, spamsız, satış zəngləri olmadan.',
            logo: './assets/universities/polimi.svg',
            logoAlt: 'Politecnico di Milano',
            logoSeal: false,
            status: 'Uyğundur',
            degree: 'MSc Kompüter Elmləri',
            uni: 'Politecnico di Milano · Milan, İtaliya',
            pill1: 'İllik €0–€150 təhsil',
            pill2: 'İngilis dilində',
            pill3: 'DSU Təqaüdü',
            c1: 'GPA göstəricin 2027 şərtlərinə uyğundur',
            c2: 'Qəbul imtahanı tələb olunmur',
            c3: 'Birbaşa dövlət universiteti portalı',
            intake: 'Payız 2027 qəbulu',
            fee: '€95 sabit ödəniş'
          },
          ready: {
            title: '…və ya artıq müraciətə hazırsansa.',
            sub: 'Sənədlərini bir dəfə yüklə, son tarixdən əvvəl bütün səhvləri yoxla və birbaşa rəsmi portallardan göndər.',
            logo: './assets/universities/warsaw.svg',
            logoAlt: 'Varşava Universiteti',
            logoSeal: true,
            status: 'Uyğundur',
            degree: 'BSc Kompüter Elmləri',
            uni: 'Varşava Universiteti · Varşava, Polşa',
            pill1: 'İllik €2,000 təhsil',
            pill2: '11 illik Attestat ✓',
            pill3: 'Co-Pilot hazırdır',
            c1: '11 illik məktəb attestatı birbaşa qəbul olunur',
            c2: 'Sənədlər Polşa portalına uyğun yoxlanılıb',
            c3: 'E-poçt və şifrələrin 100% səndə qalır',
            intake: 'Payız 2027 qəbulu',
            fee: '€72 sabit ödəniş'
          }
        }
      },
      how: {
        title: 'Necə işləyir',
        tablistLabel: 'Prometheus necə işləyir',
        s1Title: '4 dəqiqəlik səsli söhbət',
        s1Desc: 'Qiymətlərini, diplomunu və büdcəni AZ, EN və ya RU dilində Prometheus-a de.',
        s2Title: 'Dürüst uyğunluqlar al',
        s2Desc: 'Yalnız həqiqətən qəbul şansın olan universitetləri göstəririk — təxmin yoxdur.',
        s3Title: 'Sənədlərdə sıfır səhv',
        s3Desc: 'Bir dəfə yüklə. Hər sənədi yoxlayır və PDF-ləri sənin üçün hazırlayırıq.',
        s4Title: 'Öz brauzerində göndər',
        s4Desc: 'Co-Pilot formaları yanında doldurur. Şifrələr səndə qalır, “Göndər”i sən basırsan.',
        details: [
          {
            kicker: '01 / 04 · 4 DƏQİQƏLİK SƏSLİ SÖHBƏT',
            badge: '~4 dəq · Səsli və ya Səssiz',
            lead: 'Uzun anketlər və satış zəngləri yoxdur — bircə rahat söhbətlə real akademik profilin və büdcən çıxarılır.',
            bullets: [
              'İstənilən an səssiz çata keç; bank kartı tələb olunmur',
              '11-illik attestat, IB, A-Level və yerli GPA-nı beynəlxalq şkalaya çevirir',
              'Aydın xülasəni həm sənə, həm valideyninə WhatsApp və ya Telegram-a göndərir'
            ]
          },
          {
            kicker: '02 / 04 · DÜRÜST UYĞUNLUQLAR',
            badge: 'Rəsmi Qaydalar · Saxta % Yoxdur',
            lead: 'Hər universitet rəsmi qəbul qaydaları ilə yoxlanılır — uyğun olmayan proqrama boşuna portal rüsumu ödəmirsən.',
            bullets: [
              '11-illik attestat və Foundation tələblərini müraciətdən əvvəl dəqiq göstərir',
              'Hər tələb birbaşa universitetin rəsmi qəbul səhifəsinə linklə təsdiqlənir',
              '0% universitet komissiyası — komissiya verən özəl məktəblərə yönləndirmə yoxdur'
            ]
          },
          {
            kicker: '03 / 04 · SƏNƏDLƏRDƏ SIFIR SƏHV',
            badge: 'Möhür və PDF Avto-Yoxlama',
            lead: 'Güclü namizədlər çox vaxt kiçik sənəd xətasına görə imtina alır — AI bütün texniki səhvləri göndərməzdən öncə tutur.',
            bullets: [
              'Seçdiyin bütün universitetlər üçün vahid siyahı — hər sənədi cəmi bir dəfə yüklə',
              'Pasport müddəti, ASAN/Haaqa e-Apostil möhürü, notarial tərcümə və imtahan balını yoxlayır',
              'PDF-ləri hər portalın tələb etdiyi ad və ölçü limitinə avtomatik uyğunlaşdırır'
            ]
          },
          {
            kicker: '04 / 04 · ÖZ BRAUZERİNDƏ GÖNDƏR',
            badge: '0 Şifrə Paylaşımı',
            lead: 'Agentliklər girişləri özündə saxlayır. Co-Pilot sənin brauzerində işləyir — bütün şifrələr, e-poçt və son klik tam səndə qalır.',
            bullets: [
              'Uni-Assist, Universitaly və birbaşa dünya universitet portallarını yan-yana doldurur',
              'Öz e-poçtun və öz şifrələrinlə işləyir — şifrə paylaşımı sıfırdır',
              'Son «Göndər» klikini özün edirsən; universitet cavabları 24/7 WhatsApp/Telegram-a gəlir'
            ]
          }
        ]
      },
      control: {
        title: 'Bütün nəzarət səndə olsun',
        c1Title: 'Sıfır şirkət komissiyası',
        c1Desc: 'Komissiya üçün bahalı özəl məktəbləri heç vaxt təklif etmirik.',
        c2Title: 'Şifrələrin səndə qalır',
        c2Desc: 'Müraciətlər sənin öz brauzerində, sənin öz e-poçtunla edilir.',
        c3Title: '4,000 AZN ödəniş yoxdur',
        c3Desc: 'Hər universitet üçün €49-dan başlayan sabit və şəffaf ödəniş et.',
        c4Title: '100% dəyişdirmə zəmanəti',
        c4Desc: 'Fikrini dəyişdin və ya qayda uyğun gəlmədi? Pulsuz dəyiş və ya geri ödəniş al.'
      },
      proof: {
        title: 'Prometheus ilə yoluna çıxan tələbələr',
        featTag: 'MİLANA QƏBUL OLDU',
        featQuote: '“Prometheus ilə 4 dəqiqə danışdım. Şirkətə 3,500 AZN vermək əvəzinə dəqiq siyahımı gördüm, sənədlərimi bir həftəsonuna hazırlayıb Milan və Varşavaya özüm göndərdim.”',
        featName: 'Leyla M.',
        featUni: 'Politecnico di Milano',
        q1: '“Elə bilirdim 11 illik attestatla Avropa olmur. Bir neçə dəqiqəyə Varşava və Debretseni tapdı.”',
        a1: 'Tural R. · Varşava',
        q2: '“Bolonyaya yükləməzdən əvvəl transkriptdəki əksik möhürü dərhal tapdı.”',
        a2: 'Nərgiz A. · Bolonya',
        q3: '“Qızım bir link göndərdi. Telefondan ödədim və bütün qəbzləri dərhal gördüm.”',
        a3: 'Sevinc H. · Valideyn, Bakı',
        q4: '“Co-Pilot bütün Almaniya portalını doldurdu, mən də hər xananı özüm yoxladım.”',
        a4: 'Murad K. · TU Munich',
        q5: '“Zəngdə Azərbaycan dilində danışdım. Heç bir təzyiq yox idi, yalnız real rəqəmlər.”',
        a5: 'Aysel Q. · İTÜ',
        q6: '“Öz Gmail-im və girişlərim həmişə məndə qaldı. Agentdən xəbər gözləmədim.”',
        a6: 'Fərid M. · Debretsen',
        stat1: 'BİR MÜRACİƏTDƏN BAŞLAYARAQ',
        stat2Val: '4 dəq',
        stat2: 'PULSUZ UYĞUNLUQ ZƏNGİ',
        stat3: 'ŞİRKƏT KOMİSSİYASI'
      },
      pricing: {
        eyebrow: 'ŞƏFFAF QİYMƏTLƏR',
        line1: '4,000 AZN-lik şirkətləri unut.',
        line2: 'Yalnız seçdiyin universitetə ödə.',
        sub: '3+ universiteti paket et və 10% endirim al — ya da valideyninə 1 toxunuşla ödəniş linki göndər.',
        c1Kicker: 'BİRBAŞA DÖVLƏT',
        c1Title: 'Türkiyə, Polşa və Macarıstan',
        c1Sub: '11 illik attestat birbaşa qəbul olunur',
        c1B1: 'Uyğunluq və GPA çevrilməsi yoxlanılır',
        c1B2: 'Tam sənəd və PDF səhv yoxlanışı',
        c1B3: 'Brauzer Co-Pilot + pulsuz dəyişmə',
        c1FootL: 'Hər universitet üçün',
        c1FootR: '≈ 92–135 AZN',
        c2Title: 'Ağıllı Paket',
        c2Badge: '~3,500 AZN qənaət',
        c2Azn: '≈ 405 AZN · 3 uni nümunəsi (10% endirim)',
        c2Vs: '4,000 AZN şirkət ödənişinə qarşı',
        c2R1: '1× Aparıcı Aİ (İtaliya / Almaniya)',
        c2R2: '2× Birbaşa Dövlət (Polşa / Macarıstan)',
        c2R3: '10% Ağıllı Paket endirimi',
        c2B1: 'Bütün 3–4 portal üçün sənədləri 1 dəfə yüklə',
        c2B2: 'Valideynə 1 klik WhatsApp / Telegram ödənişi',
        c2B3: 'Fikrin dəyişərsə 100% pulsuz universitet dəyişimi',
        c2Cta: 'Öz siyahını qur',
        c3Kicker: 'APARICI Aİ DÖVLƏT',
        c3Title: 'İtaliya və Almaniya',
        c3Sub: 'Ödənişsiz təhsil və DSU təqaüdü',
        c3B1: 'Uni-Assist, Universitaly və CIMEA qaydaları',
        c3B2: 'Haaqa e-Apostil və DSU təqaüd yoxlanışı',
        c3B3: 'Brauzer Co-Pilot + pulsuz dəyişmə',
        c3FootL: 'Hər universitet üçün',
        c3FootR: '≈ 178 AZN',
        footnote: 'Türkiyə €49 · Polşa və Macarıstan €72 · İtaliya və Almaniya €95 · Rəsmi portal rüsumları həmişə birbaşa universitetə ödənilir.'
      },
      faq: {
        title: 'Suallar',
        q1: '4 dəqiqəlik zəng zamanı nə baş verir?',
        a1: 'Prometheus diplomun, qiymətlərin, dil səviyyən və büdcən haqqında bir neçə qısa sual verir — Azərbaycan, ingilis və ya rus dilində. Dərhal sonra real qəbul şansın olan universitetlərin siyahısını görürsən.',
        q2: '11 illik məktəb attestatı ilə xaricdə təhsilə müraciət edə bilərəm?',
        a2: 'Bəli. İtaliya və Almaniya 12 illik təhsil (və ya 1 il universitet) tələb etsə də, Polşa, Macarıstan və Türkiyənin aparıcı dövlət universitetləri 11 illik attestatı birbaşa qəbul edir. Prometheus bunu avtomatik filtrləyir.',
        q3: 'Universitet portalı şifrələrimi paylaşmalıyam?',
        a3: 'Heç vaxt. Hər müraciət sənin öz e-poçtunla, sənin öz brauzerində yaradılır. Co-Pilot formaları yanında doldurmağa kömək edir və “Göndər” düyməsini həmişə sən basırsan.',
        q4: 'Prometheus ənənəvi təhsil şirkətlərindən nə ilə fərqlənir?',
        a4: 'Ənənəvi şirkətlər 3,000–4,000 AZN alır və özəl kolleclərdən gizli komissiya qazanır. Prometheus isə €49-dan başlayan sabit qiymətlə işləyir, sıfır komissiya alır və tam nəzarəti səndə saxlayır.',
        q5: 'Valideynim ödənişi öz telefonundan edə bilər?',
        a5: 'Bəli. Universitetlərini seçdikdən sonra bir toxunuşla WhatsApp və ya Telegram ilə aydın ödəniş linki göndərirsən. Valideynin dəqiq siyahını görür və saniyələr içində təhlükəsiz ödəyir.',
        q6: 'Ödənişdən sonra universitet uyğun çıxmasa nə olur?',
        a6: '100% qorunursan. Qayda dəyişərsə və ya sənəd yoxlanışında gözlənilməz maneə çıxarsa, başqa uyğun universitetə pulsuz keçə və ya həmin yer üçün tam geri ödəniş ala bilərsən.'
      },
      coming: {
        title: 'Tezliklə',
        sub: 'QƏBULDAN SONRAKI ADDIMLAR · 2027',
        c1: 'Təqaüd uyğunlaşdırması',
        c1Grant2: 'Tam təqaüd',
        c1Desc: 'Seçdiyin universitetləri DSU, DAAD və dövlət təqaüdləri ilə avtomatik uzlaşdırır — dəqiq gəlir və son tarix qaydaları ilə.',
        c2: 'Viza yol xəritəsi',
        c2N1: 'Blok hesab',
        c2N2: 'Apostil',
        c2N3: 'Səfirlik',
        c2Desc: 'Qəbuldan sonra blok hesab, sığorta və səfirlik növbəsinə qədər addım-addım siyahı — heç bir konsulluq tarixi qaçmır.',
        c3: 'Tələbə icması',
        c3Desc: 'Eyni şəhər və universitetə gedən tələbələrlə tanış ol — mənzil bölüş, birlikdə uç və artıq oxuyanlardan məsləhət al.'
      },
      bottomCta: {
        line1: 'İtirəcəyin heç nə yoxdur.',
        line2: 'Qazanacağın isə gələcəyindir.',
        sub: 'Gələcəyin köhnə şirkət cədvəllərinə deyil, real aydınlığa layiqdir.',
        meta: 'Pulsuz 4 dəq zəng · Bank kartı tələb olunmur · AZ / EN / RU'
      },
      footer: {
        product: 'Məhsul',
        company: 'Şirkət',
        follow: 'Bizi izlə',
        about: 'Haqqımızda',
        parents: 'Valideynlər üçün',
        contact: 'Bizimlə əlaqə',
        copy: '© 2026 Prometheus. Bütün hüquqlar qorunur.',
        privacy: 'Məxfilik siyasəti',
        terms: 'İstifadə şərtləri'
      },
      modal: {
        tabVoice: 'Səsli zəng',
        tabChat: 'Səssiz çat',
        closeLabel: 'Pəncərəni bağla',
        modeVoiceLive: 'Prometheus Səs · AZ, EN, RU dillərində hazırdır',
        modeChatLive: 'Səssiz çat · Eyni təsdiqlənmiş 2027 qaydaları',
        step1Title: 'Hansı dərəcəni hədəfləyirsən?',
        step1Meta: '15 saniyə çəkir · Rəsmi dövlət universiteti qaydalarını filtrləyir.',
        step2Title: 'Hazırkı diplomun nədir?',
        step2Meta: 'Rəsmi 2027 attestat və ECTS qəbul şərtləri ilə yoxlanılır.',
        back: '← Geri',
        resultsTitle: 'Sənin nümunə siyahın',
        resultsMeta: '3 təsdiqlənmiş dövlət universiteti · 0% komissiya',
        saveAndSignIn: 'Siyahını saxla və daxil ol',
        changeDiploma: '← Diplomu dəyiş',
        reset: 'Yenidən başla',
        authMatchesPill: '3 uyğun universitet hazırdır',
        authModeVoice: 'PULSUZ 4 DƏQ ZƏNG',
        authModeChat: 'SƏSSİZ ÇAT',
        authTitleVoice: 'Siyahını saxla və zəngi aç',
        authTitleChat: 'Siyahını saxla və səssiz çatı aç',
        authTitleLogin: 'Xoş gəldin',
        authMetaVoice: 'Google və ya Apple ilə bir toxunuş — siyahın gizli saxlanılır və pulsuz zəng açılır.',
        authMetaChat: 'Google və ya Apple ilə bir toxunuş — siyahın saxlanılır və səssiz çat açılır.',
        authMetaLogin: 'Saxlanılmış siyahın, sənədlərin və 4 dəqiqəlik AI zəngin üçün daxil ol.',
        authGoogle: 'Google ilə davam et',
        authApple: 'Apple ilə davam et',
        authConnectingGoogle: 'Google ilə bağlanır…',
        authConnectingApple: 'Apple ilə bağlanır…',
        authNote: 'Tam məxfi · Spam yoxdur · Şirkət zəngləri sıfırdır',
        authBack: '← Siyahıya qayıt',
        authBackToStart: 'Əvvəlcə uyğunluqlarıma bax →',
        readyTitleVoice: 'Daxil oldun — zəngə hazırsan',
        readyTitleChat: 'Daxil oldun — səssiz çat hazırdır',
        readyMetaVoice: 'Pulsuz 4 dəqiqəlik AI uyğunluq zəngin açıldı. Hazır olanda başla.',
        readyMetaChat: 'Şəxsi səssiz çatın açıldı. Hazır olanda yaza bilərsən.',
        readyStudentName: 'Leyla Məmmədova',
        readyVerifiedVia: '{provider} ilə təsdiqləndi',
        readySwitchAccount: 'Dəyiş',
        readySavedIntake: '3 uyğun universitet yadda saxlanıldı',
        readySavedLogin: 'Profilin və siyahın sinxronlaşdırıldı',
        readyConsoleTagVoice: 'PROMETHEUS SƏS · HAZIRDIR',
        readyConsoleSubVoice: '4 dəqiqəlik uyğunluq zəngi · AZ, EN və ya RU · Bank kartı tələb olunmur',
        readyConsoleTagChat: 'SƏSSİZ ÇAT · HAZIRDIR',
        readyConsoleSubChat: 'Öz ritmində yaz · Eyni təsdiqlənmiş 2027 qaydaları',
        startCall: '4 dəqiqəlik zəngə başla',
        startChat: 'Səssiz çata başla',
        openChatLogin: 'Səssiz çatı aç',
        launchingCall: '4 dəq zəngə qoşulur…',
        launchingChat: 'Səssiz çat açılır…',
        liveNoteVoice: 'Qoşuldu — canlı 4 dəqiqəlik Prometheus zəngi növbəti ekranda açılır.',
        liveNoteChat: 'Qoşuldu — saxlanılmış siyahınla səssiz çat növbəti ekranda açılır.',
        readyReset: 'Fərqli uyğunluqlara bax',
        degrees: [
          { id: 'bachelor', icon: 'bachelor', label: 'Bakalavr dərəcəsi', sub: 'İngilis dilində bakalavr təhsili' },
          { id: 'master', icon: 'master', label: 'Magistr dərəcəsi', sub: 'Dövlət universitetlərində magistratura' }
        ],
        diplomas: {
          bachelor: [
            { id: 'attestat11', icon: 'diploma', label: '11 illik məktəb attestatı', sub: 'Polşa, Macarıstan və Türkiyəyə birbaşa giriş' },
            { id: 'twelveYear', icon: 'globe', label: '12 illik / IB / A-Level / 1-ci kurs', sub: 'İtaliya və Almaniyanı da açır' }
          ],
          master: [
            { id: 'bachelorDone', icon: 'diploma', label: 'Bakalavr diplomu (və ya son kurs)', sub: 'İtaliya, Almaniya və Polşaya birbaşa giriş' },
            { id: 'bachelorSwitch', icon: 'globe', label: 'Yaxın ixtisasa keçid', sub: 'ECTS kredit qaydalarını avtomatik yoxlayır' }
          ]
        },
        matches: {
          attestat11: [
            { uni: 'Varşava Universiteti', logo: './assets/universities/warsaw.svg', meta: 'Polşa · İngilis BSc · 11 illik attestatla', fee: '€72' },
            { uni: 'Debretsen Universiteti', logo: './assets/universities/debrecen.png', meta: 'Macarıstan · Dövlət · Təqaüd imkanı', fee: '€72' },
            { uni: 'İstanbul Texniki Universiteti', logo: './assets/universities/itu.svg', meta: 'Türkiyə · Aparıcı dövlət mühəndisliyi', fee: '€49' }
          ],
          twelveYear: [
            { uni: 'Politecnico di Milano', logo: './assets/universities/polimi.svg', meta: 'İtaliya · DSU ilə illik €0–€150', fee: '€95' },
            { uni: 'Bolonya Universiteti', logo: './assets/universities/bologna.svg', meta: 'İtaliya · İngilis dilində dövlət proqramı', fee: '€95' },
            { uni: 'Varşava Universiteti', logo: './assets/universities/warsaw.svg', meta: 'Polşa · Birbaşa rəsmi portal', fee: '€72' }
          ],
          bachelorDone: [
            { uni: 'Politecnico di Milano', logo: './assets/universities/polimi.svg', meta: 'İtaliya · MSc · Qəbul imtahansız', fee: '€95' },
            { uni: 'TU Munich', logo: './assets/universities/tum.svg', meta: 'Almaniya · Dövlət · Aparıcı mühəndislik', fee: '€95' },
            { uni: 'Bolonya Universiteti', logo: './assets/universities/bologna.svg', meta: 'İtaliya · DSU təqaüdünə uyğun', fee: '€95' }
          ],
          bachelorSwitch: [
            { uni: 'Bolonya Universiteti', logo: './assets/universities/bologna.svg', meta: 'İtaliya · Çevik ECTS keçid qaydaları', fee: '€95' },
            { uni: 'Varşava Universiteti', logo: './assets/universities/warsaw.svg', meta: 'Polşa · İngilis MSc · Aydın proqram yoxlanışı', fee: '€72' },
            { uni: 'Debretsen Universiteti', logo: './assets/universities/debrecen.png', meta: 'Macarıstan · Dövlət ingilis proqramı', fee: '€72' }
          ]
        }
      }
    },

    ru: {
      pageTitle: 'prometheus. — Поступление за границу наконец стало простым.',
      skip: 'Перейти к основному контенту',
      nav: {
        how: 'Как это работает',
        pricing: 'Цены',
        faq: 'Вопросы',
        login: 'Войти'
      },
      cta: {
        getStarted: 'Начать'
      },
      hero: {
        tag1: 'БЕСПЛАТНЫЙ ЗВОНОК 4 МИН',
        tag2: '0% КОМИССИИ АГЕНТСТВ',
        title: 'ПОСТУПЛЕНИЕ ЗА ГРАНИЦУ НАКОНЕЦ СТАЛО ПРОСТЫМ.',
        sub: 'Prometheus — твой личный ИИ-агент по поступлению за границу: подбирает ведущие зарубежные вузы и ведёт каждую заявку до отправки.',
        silent: 'ИЛИ ТИХИЙ ЧАТ',
        bubble1: 'Отличные новости! Politecnico di Milano и Варшавский университет подходят под твой GPA и бюджет. Показать план?',
        bubble2: 'Да, покажи.',
        uniLabel: 'ПОДБОР ВЕДУЩИХ ЗАРУБЕЖНЫХ УНИВЕРСИТЕТОВ'
      },
      dual: {
        why: 'ПОЧЕМУ ПОДХОДИТ',
        tab1: 'Просто изучаю',
        tab2: 'Готов подавать',
        states: {
          exploring: {
            title: 'Если ты пока только присматриваешься…',
            sub: 'Поговори с Prometheus 4 минуты. Узнай реальные шансы — без давления, спама и навязчивых звонков агентств.',
            logo: './assets/universities/polimi.svg',
            logoAlt: 'Politecnico di Milano',
            logoSeal: false,
            status: 'Подходишь',
            degree: 'MSc Computer Science',
            uni: 'Politecnico di Milano · Милан, Италия',
            pill1: '€0–€150/год учёба',
            pill2: 'На английском',
            pill3: 'Стипендия DSU',
            c1: 'Твой GPA проходит по правилам 2027',
            c2: 'Без вступительного экзамена',
            c3: 'Прямой портал госвуза',
            intake: 'Набор осень 2027',
            fee: '€95 фикс. сбор'
          },
          ready: {
            title: '…или уже готов подавать документы.',
            sub: 'Загрузи документы один раз, исправь ошибки до дедлайна и подай напрямую через официальный портал каждого вуза.',
            logo: './assets/universities/warsaw.svg',
            logoAlt: 'Варшавский университет',
            logoSeal: true,
            status: 'Подходишь',
            degree: 'BSc Computer Science',
            uni: 'Варшавский университет · Варшава, Польша',
            pill1: '€2,000/год учёба',
            pill2: 'Аттестат 11 лет ✓',
            pill3: 'Co-Pilot готов',
            c1: '11-летний аттестат принимается напрямую',
            c2: 'Документы проверены под портал Польши',
            c3: 'Почта и пароли остаются только у тебя',
            intake: 'Набор осень 2027',
            fee: '€72 фикс. сбор'
          }
        }
      },
      how: {
        title: 'Как это работает',
        tablistLabel: 'Как работает Prometheus',
        s1Title: 'Голосовой звонок 4 мин',
        s1Desc: 'Расскажи об оценках, дипломе и бюджете на EN, AZ или RU.',
        s2Title: 'Честный подбор вузов',
        s2Desc: 'Показываем только те университеты, куда ты реально проходишь — без догадок.',
        s3Title: 'Ноль ошибок в документах',
        s3Desc: 'Загрузи один раз. Проверим каждую справку и соберём правильные PDF.',
        s4Title: 'Подача в твоём браузере',
        s4Desc: 'Co-Pilot заполняет анкеты рядом с тобой. Логины твои — кнопку «Отправить» жмёшь ты.',
        details: [
          {
            kicker: '01 / 04 · ГОЛОСОВОЙ ЗВОНОК 4 МИН',
            badge: '~4 мин · Голос или Чат',
            lead: 'Никаких длинных анкет и навязчивых звонков — один живой разговор точно фиксирует твой профиль и бюджет.',
            bullets: [
              'Можно перейти в тихий текстовый чат в любой момент, без привязки карты',
              'Автоматически переводит 11-летний аттестат, IB, A-Levels и локальный GPA',
              'Отправляет понятную сводку в WhatsApp или Telegram — удобно показать родителям'
            ]
          },
          {
            kicker: '02 / 04 · ЧЕСТНЫЙ ПОДБОР ВУЗОВ',
            badge: 'Официальные правила · Без фейк-%',
            lead: 'Каждый вуз сверяется с официальным регламентом — ты не тратишь невозвратные сборы порталов впустую.',
            bullets: [
              'Заранее проверяет правила по 11-летнему аттестату, Foundation и экзаменам',
              'Каждое требование подтверждено прямой ссылкой на официальный сайт вуза',
              '0% комиссий от вузов — только сильные программы под твой балл и бюджет'
            ]
          },
          {
            kicker: '03 / 04 · НОЛЬ ОШИБОК В ДОКУМЕНТАХ',
            badge: 'Автопроверка печатей и PDF',
            lead: 'Сильные абитуриенты часто получают отказ из-за мелких ошибок в сканах — AI находит их за секунды до подачи.',
            bullets: [
              'Единый чеклист сразу по всем выбранным вузам — загружаешь каждый документ один раз',
              'Проверяет срок паспорта, Гаагский e-Апостиль, нотариальный перевод и IELTS/SAT',
              'Автоматически склеивает, переименовывает и сжимает PDF под лимиты порталов'
            ]
          },
          {
            kicker: '04 / 04 · ПОДАЧА В ТВОЁМ БРАУЗЕРЕ',
            badge: '0 переданных паролей',
            lead: 'Агентства забирают доступы себе. Co-Pilot работает прямо в твоём браузере — все пароли, почта и финальный клик только у тебя.',
            bullets: [
              'Заполняет анкеты на Uni-Assist, Universitaly и прямых порталах вузов мира',
              'Работает с твоей личной почтой и логинами — без передачи паролей',
              'Кнопку «Отправить» нажимаешь ты сам; ответы вузов приходят в WhatsApp/Telegram 24/7'
            ]
          }
        ]
      },
      control: {
        title: 'Полный контроль в твоих руках',
        c1Title: 'Ноль комиссий агентств',
        c1Desc: 'Мы никогда не продвигаем дорогие частные колледжи ради процента.',
        c2Title: 'Пароли остаются у тебя',
        c2Desc: 'Все заявки оформляются в твоём браузере и на твой личный email.',
        c3Title: 'Без авансов в 4,000 AZN',
        c3Desc: 'Плати простую фиксированную цену за каждый вуз — от €49.',
        c4Title: '100% защита замены',
        c4Desc: 'Передумал или правила не совпали? Бесплатная замена вуза или возврат.'
      },
      proof: {
        title: 'Студенты, рядом с которыми Prometheus',
        featTag: 'ПОСТУПИЛА В МИЛАН',
        featQuote: '«Я поговорила с Prometheus 4 минуты. Вместо того чтобы платить агентству 3,500 AZN, увидела точный список вузов, привела документы в порядок за выходные и сама подала в Милан и Варшаву».',
        featName: 'Лейла М.',
        featUni: 'Politecnico di Milano',
        q1: '«Думал, 11-летний аттестат закрывает Европу. За пару минут нашёл Варшаву и Дебрецен».',
        a1: 'Турал Р. · Варшава',
        q2: '«Нашёл пропущенную печать в выписке ещё до загрузки в Болонью».',
        a2: 'Наргиз А. · Болонья',
        q3: '«Дочь прислала одну ссылку. Я оплатила с телефона и сразу увидела все чеки».',
        a3: 'Севиндж Г. · Родитель, Баку',
        q4: '«Co-Pilot заполнил весь немецкий портал, а я спокойно проверил каждое поле».',
        a4: 'Мурад К. · TU Munich',
        q5: '«Общалась на азербайджанском. Никакого давления, только реальные цифры».',
        a5: 'Айсель Г. · ITU',
        q6: '«Мой Gmail и все доступы всегда были при мне. Не пришлось ждать ответов от агента».',
        a6: 'Фарид М. · Дебрецен',
        stat1: 'ОТ ЗА ОДНУ ЗАЯВКУ',
        stat2Val: '4 мин',
        stat2: 'БЕСПЛАТНЫЙ ЗВОНОК',
        stat3: 'КОМИССИЯ АГЕНТСТВ'
      },
      pricing: {
        eyebrow: 'ПРОЗРАЧНЫЕ ЦЕНЫ',
        line1: 'Забудь об агентствах за 4,000 AZN.',
        line2: 'Плати только за выбранный вуз.',
        sub: 'Выбери 3+ вуза со скидкой 10% — или отправь родителю ссылку на оплату в один клик.',
        c1Kicker: 'ПРЯМЫЕ ГОСВУЗЫ',
        c1Title: 'Турция, Польша и Венгрия',
        c1Sub: '11-летний аттестат принимается напрямую',
        c1B1: 'Проверка правил и перевод GPA',
        c1B2: 'Полная проверка сканов и PDF',
        c1B3: 'Браузерный Co-Pilot + бесплатная замена',
        c1FootL: 'За один вуз',
        c1FootR: '≈ 92–135 AZN',
        c2Title: 'Умный пакет',
        c2Badge: 'Экономия ~3,500 AZN',
        c2Azn: '≈ 405 AZN · пример на 3 вуза (−10%)',
        c2Vs: 'вместо 4,000 AZN агентству',
        c2R1: '1× Топ ЕС (Италия / Германия)',
        c2R2: '2× Прямой госвуз (Польша / Венгрия)',
        c2R3: 'Скидка 10% за Умный пакет',
        c2B1: 'Загрузи документы 1 раз сразу для 3–4 порталов',
        c2B2: 'Ссылка на оплату родителю в WhatsApp / Telegram',
        c2B3: '100% бесплатная замена вуза при смене планов',
        c2Cta: 'Собрать свой список',
        c3Kicker: 'ТОП ГОСВУЗЫ ЕС',
        c3Title: 'Италия и Германия',
        c3Sub: 'Бесплатное обучение и стипендия DSU',
        c3B1: 'Правила Uni-Assist, Universitaly и CIMEA',
        c3B2: 'Проверка e-Апостиля и гранта DSU',
        c3B3: 'Браузерный Co-Pilot + бесплатная замена',
        c3FootL: 'За один вуз',
        c3FootR: '≈ 178 AZN',
        footnote: 'Турция €49 · Польша и Венгрия €72 · Италия и Германия €95 · Официальные сборы порталов всегда оплачиваются напрямую вузу.'
      },
      faq: {
        title: 'Вопросы',
        q1: 'Что происходит во время 4-минутного звонка?',
        a1: 'Prometheus задаёт несколько быстрых вопросов о дипломе, оценках, языке и бюджете — на русском, азербайджанском или английском. Сразу после ты получаешь честный список университетов, куда реально проходишь.',
        q2: 'Можно ли поступить за границу с 11-летним аттестатом?',
        a2: 'Да. Хотя Италия и Германия требуют 12 лет обучения (или 1 курс вуза), ведущие госвузы Польши, Венгрии и Турции принимают 11-летний аттестат напрямую. Prometheus учитывает это автоматически.',
        q3: 'Нужно ли передавать пароли от порталов вузов?',
        a3: 'Никогда. Все аккаунты создаются на твой личный email в твоём браузере. Co-Pilot помогает заполнить формы рядом с тобой, а отправку всегда подтверждаешь ты.',
        q4: 'Чем Prometheus отличается от обычного агентства?',
        a4: 'Агентства берут 3,000–4,000 AZN авансом и получают скрытые комиссии от частных вузов. Prometheus работает по фиксированной цене от €49 за госвуз, берёт 0% комиссий и оставляет полный контроль у тебя.',
        q5: 'Может ли родитель оплатить заявки со своего телефона?',
        a5: 'Да. Выбери вузы и в один клик отправь понятную ссылку на оплату в WhatsApp или Telegram. Родитель увидит точный список и безопасно оплатит за пару секунд.',
        q6: 'Что если после оплаты вуз окажется недоступным?',
        a6: 'Ты полностью защищён. Если правила изменились или проверка документов выявила преграду, можно бесплатно заменить вуз на другой или оформить полный возврат за эту заявку.'
      },
      coming: {
        title: 'Скоро',
        sub: 'ПОСЛЕ ПОСТУПЛЕНИЯ · ПЛАН 2027',
        c1: 'Подбор стипендий',
        c1Grant2: 'Полный грант',
        c1Desc: 'Автоматически сопоставляет твой список с DSU, DAAD и госгрантами, под которые ты реально проходишь — с точными сроками.',
        c2: 'Визовый маршрут',
        c2N1: 'Блок-счёт',
        c2N2: 'Апостиль',
        c2N3: 'Консульство',
        c2Desc: 'Пошаговый план после оффера: от блокированного счёта и страховки до записи в посольство без пропущенных слотов.',
        c3: 'Сообщество студентов',
        c3Desc: 'Знакомься с поступившими в твой город и кампус — ищи жильё вместе, лети одной компанией и спрашивай советы у старшекурсников.'
      },
      bottomCta: {
        line1: 'Терять нечего.',
        line2: 'Впереди твоё будущее.',
        sub: 'Твоё будущее заслуживает ясности, а не устаревших таблиц агентств.',
        meta: 'Бесплатный звонок 4 мин · Без привязки карты · RU / AZ / EN'
      },
      footer: {
        product: 'Продукт',
        company: 'Компания',
        follow: 'Мы в соцсетях',
        about: 'О нас',
        parents: 'Для родителей',
        contact: 'Связаться с нами',
        copy: '© 2026 Prometheus. Все права защищены.',
        privacy: 'Политика конфиденциальности',
        terms: 'Условия использования'
      },
      modal: {
        tabVoice: 'Голосовой звонок',
        tabChat: 'Тихий чат',
        closeLabel: 'Закрыть окно',
        modeVoiceLive: 'Prometheus Voice · Готов на RU, AZ, EN',
        modeChatLive: 'Тихий чат · Те же официальные правила 2027',
        step1Title: 'На какую степень поступаешь?',
        step1Meta: 'Займёт 15 секунд · Проверяет реальные правила госвузов.',
        step2Title: 'Какой у тебя сейчас диплом?',
        step2Meta: 'Сверяем с официальными правилами 2027 по аттестату и ECTS.',
        back: '← Назад',
        resultsTitle: 'Твой примерный список',
        resultsMeta: '3 проверенных госвуза · 0% комиссии агентств',
        saveAndSignIn: 'Войти и сохранить список',
        changeDiploma: '← Сменить диплом',
        reset: 'Начать заново',
        authMatchesPill: '3 подходящих вуза готовы',
        authModeVoice: 'БЕСПЛАТНЫЙ ЗВОНОК 4 МИН',
        authModeChat: 'ТИХИЙ ЧАТ',
        authTitleVoice: 'Войди, чтобы сохранить список',
        authTitleChat: 'Войди, чтобы открыть тихий чат',
        authTitleLogin: 'С возвращением',
        authMetaVoice: 'Один клик через Google или Apple — список сохранится и откроется бесплатный звонок.',
        authMetaChat: 'Один клик через Google или Apple — список сохранится и откроется тихий чат.',
        authMetaLogin: 'Войди, чтобы открыть сохранённые вузы, документы и 4-минутный AI-звонок.',
        authGoogle: 'Продолжить с Google',
        authApple: 'Продолжить с Apple',
        authConnectingGoogle: 'Подключение к Google…',
        authConnectingApple: 'Подключение к Apple…',
        authNote: 'Полностью приватно · Без спама · Без звонков агентств',
        authBack: '← Назад к списку',
        authBackToStart: 'Сначала посмотреть мои вузы →',
        readyTitleVoice: 'Вход выполнен — всё готово',
        readyTitleChat: 'Вход выполнен — чат готов',
        readyMetaVoice: 'Бесплатный 4-минутный AI-звонок открыт. Начинай, когда будешь готов.',
        readyMetaChat: 'Приватный тихий чат открыт. Пиши в удобном темпе.',
        readyStudentName: 'Лейла Мамедова',
        readyVerifiedVia: 'Подтверждено через {provider}',
        readySwitchAccount: 'Сменить',
        readySavedIntake: '3 проверенных вуза сохранены',
        readySavedLogin: 'Профиль и список вузов синхронизированы',
        readyConsoleTagVoice: 'PROMETHEUS VOICE · ГОТОВ',
        readyConsoleSubVoice: '4-минутный звонок по поступлению · RU, AZ или EN · Без карты',
        readyConsoleTagChat: 'ТИХИЙ ЧАТ · ГОТОВ',
        readyConsoleSubChat: 'Спокойный текстовый формат · Официальные правила 2027',
        startCall: 'Начать 4-минутный звонок',
        startChat: 'Начать тихий чат',
        openChatLogin: 'Открыть тихий чат',
        launchingCall: 'Подключаем звонок 4 мин…',
        launchingChat: 'Открываем тихий чат…',
        liveNoteVoice: 'Подключено — живой 4-минутный звонок Prometheus откроется на следующем экране.',
        liveNoteChat: 'Подключено — тихий чат с твоим списком вузов откроется на следующем экране.',
        readyReset: 'Посмотреть другие вузы',
        degrees: [
          { id: 'bachelor', icon: 'bachelor', label: 'Бакалавриат', sub: 'Программы на английском языке' },
          { id: 'master', icon: 'master', label: 'Магистратура', sub: 'Государственные вузы Европы' }
        ],
        diplomas: {
          bachelor: [
            { id: 'attestat11', icon: 'diploma', label: '11-летний школьный аттестат', sub: 'Прямое поступление в Польшу, Венгрию и Турцию' },
            { id: 'twelveYear', icon: 'globe', label: '12 лет / IB / A-Level / 1 курс', sub: 'Также открывает Италию и Германию' }
          ],
          master: [
            { id: 'bachelorDone', icon: 'diploma', label: 'Диплом бакалавра (или выпускной курс)', sub: 'Прямой вход в Италию, Германию и Польшу' },
            { id: 'bachelorSwitch', icon: 'globe', label: 'Смена направления на смежное', sub: 'Автопроверка кредитов ECTS' }
          ]
        },
        matches: {
          attestat11: [
            { uni: 'Варшавский университет', logo: './assets/universities/warsaw.svg', meta: 'Польша · BSc на английском · С 11-летним аттестатом', fee: '€72' },
            { uni: 'Университет Дебрецена', logo: './assets/universities/debrecen.png', meta: 'Венгрия · Госвуз · Доступна стипендия', fee: '€72' },
            { uni: 'Стамбульский тех. университет', logo: './assets/universities/itu.svg', meta: 'Турция · Топ инженерный госвуз', fee: '€49' }
          ],
          twelveYear: [
            { uni: 'Politecnico di Milano', logo: './assets/universities/polimi.svg', meta: 'Италия · €0–€150/год с грантом DSU', fee: '€95' },
            { uni: 'Болонский университет', logo: './assets/universities/bologna.svg', meta: 'Италия · Госпрограмма на английском', fee: '€95' },
            { uni: 'Варшавский университет', logo: './assets/universities/warsaw.svg', meta: 'Польша · Прямой официальный портал', fee: '€72' }
          ],
          bachelorDone: [
            { uni: 'Politecnico di Milano', logo: './assets/universities/polimi.svg', meta: 'Италия · MSc · Без вступительного экзамена', fee: '€95' },
            { uni: 'TU Munich', logo: './assets/universities/tum.svg', meta: 'Германия · Госвуз · Топ инженерия ЕС', fee: '€95' },
            { uni: 'Болонский университет', logo: './assets/universities/bologna.svg', meta: 'Италия · Подходит под стипендию DSU', fee: '€95' }
          ],
          bachelorSwitch: [
            { uni: 'Болонский университет', logo: './assets/universities/bologna.svg', meta: 'Италия · Гибкий зачёт кредитов ECTS', fee: '€95' },
            { uni: 'Варшавский университет', logo: './assets/universities/warsaw.svg', meta: 'Польша · MSc на английском · Прозрачный силлабус', fee: '€72' },
            { uni: 'Университет Дебрецена', logo: './assets/universities/debrecen.png', meta: 'Венгрия · Госпрограмма на английском', fee: '€72' }
          ]
        }
      }
    }
  };

  /* ========================================================================
     STATE
     ======================================================================== */
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = (urlParams.get('lang') || '').toLowerCase();
  const urlDual = (urlParams.get('dual') || '').toLowerCase();
  const urlStepRaw = parseInt(urlParams.get('step') || '1', 10);
  const initialLang = (urlLang && COPY[urlLang]) ? urlLang : 'az';
  const initialDual = (urlDual === 'ready' || urlDual === 'exploring') ? urlDual : 'exploring';
  const initialHowStep = (!Number.isNaN(urlStepRaw) && urlStepRaw >= 1 && urlStepRaw <= 4) ? urlStepRaw - 1 : 0;

  const state = {
    lang: initialLang,
    dualState: initialDual,
    howStep: initialHowStep,
    modalEntry: 'intake',
    modalMode: 'voice',
    modalStep: 1,
    selectedDegree: null,
    selectedDiploma: null,
    authUser: null,
    oauthPending: null,
    launchPending: false,
    sessionLaunched: false,
    lastTrigger: null
  };

  /* ========================================================================
     HELPERS
     ======================================================================== */
  function getByPath(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function applyTranslations() {
    const dict = COPY[state.lang] || COPY.az;
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = getByPath(dict, el.dataset.i18n);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderDualState(false);
    renderHowItWorksContent();
    if (previewModal) renderModal();
    window.dispatchEvent(new CustomEvent('prometheus:langchange', { detail: { lang: state.lang } }));
  }

  /* ========================================================================
     BAND 2 — DUAL-STATE SPLIT
     ======================================================================== */
  const dualCard = document.getElementById('dualMatchCard');
  const dualEls = {
    title: document.getElementById('dualTitle'),
    sub: document.getElementById('dualSub'),
    logo: document.getElementById('matchUniLogo'),
    statusText: document.getElementById('matchStatusText'),
    degree: document.getElementById('matchDegree'),
    uni: document.getElementById('matchUni'),
    pill1: document.getElementById('matchPill1'),
    pill2: document.getElementById('matchPill2'),
    pill3: document.getElementById('matchPill3'),
    c1: document.getElementById('matchCheck1'),
    c2: document.getElementById('matchCheck2'),
    c3: document.getElementById('matchCheck3'),
    intake: document.getElementById('matchIntake'),
    fee: document.getElementById('matchFee')
  };

  function renderDualState(animate) {
    const data = COPY[state.lang].dual.states[state.dualState];
    if (!data) return;

    const writeContent = () => {
      dualEls.title.textContent = data.title;
      dualEls.sub.textContent = data.sub;
      if (dualEls.logo) {
        dualEls.logo.src = data.logo;
        dualEls.logo.alt = data.logoAlt;
        dualEls.logo.classList.toggle('is-seal', Boolean(data.logoSeal));
      }
      if (dualEls.statusText) dualEls.statusText.textContent = data.status;
      dualEls.degree.textContent = data.degree;
      dualEls.uni.textContent = data.uni;
      dualEls.pill1.textContent = data.pill1;
      dualEls.pill2.textContent = data.pill2;
      dualEls.pill3.textContent = data.pill3;
      dualEls.c1.textContent = data.c1;
      dualEls.c2.textContent = data.c2;
      dualEls.c3.textContent = data.c3;
      if (dualEls.intake) dualEls.intake.textContent = data.intake;
      if (dualEls.fee) dualEls.fee.textContent = data.fee;
    };

    document.querySelectorAll('[data-dual-state]').forEach((btn) => {
      const isActive = btn.dataset.dualState === state.dualState;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    if (animate && dualCard) {
      dualCard.classList.add('is-swapping');
      window.setTimeout(() => {
        writeContent();
        dualCard.classList.remove('is-swapping');
      }, 140);
    } else {
      writeContent();
    }
  }

  document.querySelectorAll('[data-dual-state]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.dualState === state.dualState) return;
      state.dualState = btn.dataset.dualState;
      renderDualState(true);
    });
  });

  /* ========================================================================
     LANGUAGE SWITCHER
     ======================================================================== */
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (!COPY[nextLang] || nextLang === state.lang) return;
      state.lang = nextLang;
      applyTranslations();
    });
  });

  /* ========================================================================
     MOBILE DRAWER
     ======================================================================== */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileMenuOpen = document.getElementById('mobileMenuOpen');
  const mobileMenuClose = document.getElementById('mobileMenuClose');

  function openDrawer() {
    mobileDrawer.hidden = false;
    mobileMenuOpen.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    mobileMenuClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    mobileMenuOpen.setAttribute('aria-expanded', 'false');
    if (!previewModal || previewModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  mobileMenuOpen.addEventListener('click', openDrawer);
  mobileMenuClose.addEventListener('click', closeDrawer);
  mobileDrawer.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeDrawer();
  });
  mobileDrawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* ========================================================================
     FLAGSHIP INTERACTIVE PREVIEW & SIGN-IN MODAL (STEPS 1–4 + LAUNCH STATE)
     Strictly null-safe for pages without #previewModal (e.g. coming-soon.html)
     ======================================================================== */
  const previewModal = document.getElementById('previewModal');
  const previewModalCard = document.getElementById('previewModalCard');
  const modalBrandMark = document.getElementById('modalBrandMark');
  const modalModeTabs = document.getElementById('modalModeTabs');
  const modalClose = document.getElementById('modalClose');
  const modalProgress = document.getElementById('modalProgress');
  const modalProgressSegments = document.getElementById('modalProgressSegments');
  const modalStepCounter = document.getElementById('modalStepCounter');
  const modalModePill = document.getElementById('modalModePill');
  const modalModePillText = document.getElementById('modalModePillText');
  const modalSelectedCrumb = document.getElementById('modalSelectedCrumb');
  const modalLoginEmblem = document.getElementById('modalLoginEmblem');
  const modalTitle = document.getElementById('modalTitle');
  const modalStepMeta = document.getElementById('modalStepMeta');
  const modalOptionsWrap = document.getElementById('modalOptionsWrap');
  const modalOptions = document.getElementById('modalOptions');
  const modalStepBackRow = document.getElementById('modalStepBackRow');
  const modalStepBackBtn = document.getElementById('modalStepBackBtn');
  const modalResults = document.getElementById('modalResults');
  const modalResultList = document.getElementById('modalResultList');
  const modalSaveSignInBtn = document.getElementById('modalSaveSignInBtn');
  const modalSaveSignInText = document.getElementById('modalSaveSignInText');
  const modalChangeDiplomaBtn = document.getElementById('modalChangeDiplomaBtn');
  const modalResetBtn = document.getElementById('modalResetBtn');
  const modalAuth = document.getElementById('modalAuth');
  const modalAuthContext = document.getElementById('modalAuthContext');
  const modalAuthMatchesPill = document.getElementById('modalAuthMatchesPill');
  const modalAuthModeTag = document.getElementById('modalAuthModeTag');
  const modalAuthUniPreview = document.getElementById('modalAuthUniPreview');
  const oauthGoogleBtn = document.getElementById('oauthGoogleBtn');
  const oauthAppleBtn = document.getElementById('oauthAppleBtn');
  const oauthGoogleText = document.getElementById('oauthGoogleText');
  const oauthAppleText = document.getElementById('oauthAppleText');
  const oauthNoteText = document.getElementById('oauthNoteText');
  const modalAuthBackBtn = document.getElementById('modalAuthBackBtn');
  const modalReady = document.getElementById('modalReady');
  const modalAccountAvatar = document.getElementById('modalAccountAvatar');
  const modalAccountName = document.getElementById('modalAccountName');
  const modalAccountProvider = document.getElementById('modalAccountProvider');
  const modalAccountEmail = document.getElementById('modalAccountEmail');
  const modalSwitchAccountBtn = document.getElementById('modalSwitchAccountBtn');
  const modalSavedTitle = document.getElementById('modalSavedTitle');
  const modalSavedUnis = document.getElementById('modalSavedUnis');
  const modalConsoleOrb = document.getElementById('modalConsoleOrb');
  const modalConsoleChatIcon = document.getElementById('modalConsoleChatIcon');
  const modalConsoleTag = document.getElementById('modalConsoleTag');
  const modalConsoleSub = document.getElementById('modalConsoleSub');
  const modalLaunchBtn = document.getElementById('modalLaunchBtn');
  const modalLaunchText = document.getElementById('modalLaunchText');
  const modalLaunchArrow = document.getElementById('modalLaunchArrow');
  const modalLiveNote = document.getElementById('modalLiveNote');
  const modalReadyResetBtn = document.getElementById('modalReadyResetBtn');

  let oauthTimer = null;
  let launchTimer = null;

  function clearModalTimers() {
    if (oauthTimer) {
      window.clearTimeout(oauthTimer);
      oauthTimer = null;
    }
    if (launchTimer) {
      window.clearTimeout(launchTimer);
      launchTimer = null;
    }
    state.oauthPending = null;
    state.launchPending = false;
  }

  function buildModalOptionIcon(kind) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const add = (tag, attrs) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    };

    if (kind === 'bachelor') {
      add('path', { d: 'M22 10v6M2 10l10-5 10 5-10 5z' });
      add('path', { d: 'M6 12v5c3 3 9 3 12 0v-5' });
    } else if (kind === 'master') {
      add('circle', { cx: '12', cy: '8', r: '6' });
      add('path', { d: 'M15.477 12.89 17 22l-5-3-5 3 1.523-9.11' });
    } else if (kind === 'diploma') {
      add('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' });
      add('polyline', { points: '14 2 14 8 20 8' });
      add('path', { d: 'm9 15 2 2 4-4' });
    } else {
      add('circle', { cx: '12', cy: '12', r: '9' });
      add('line', { x1: '2', y1: '12', x2: '22', y2: '12' });
      add('path', { d: 'M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z' });
    }
    return svg;
  }

  function getActiveMatches(m) {
    if (!state.selectedDiploma) return null;
    return m.matches[state.selectedDiploma] || m.matches.attestat11;
  }

  function syncOAuthButtons(m) {
    const busy = Boolean(state.oauthPending);
    if (oauthGoogleBtn) {
      oauthGoogleBtn.disabled = busy;
      oauthGoogleBtn.classList.toggle('is-loading', state.oauthPending === 'google');
    }
    if (oauthAppleBtn) {
      oauthAppleBtn.disabled = busy;
      oauthAppleBtn.classList.toggle('is-loading', state.oauthPending === 'apple');
    }
    if (oauthGoogleText) {
      oauthGoogleText.textContent = state.oauthPending === 'google' ? m.authConnectingGoogle : m.authGoogle;
    }
    if (oauthAppleText) {
      oauthAppleText.textContent = state.oauthPending === 'apple' ? m.authConnectingApple : m.authApple;
    }
  }

  function syncProgressRail() {
    if (!modalProgress || !modalProgressSegments || !modalStepCounter) return;
    const isDirectLogin = state.modalEntry === 'login';
    const showProgress = !isDirectLogin && state.modalStep >= 1 && state.modalStep <= 5;
    modalProgress.hidden = !showProgress;
    if (!showProgress) return;

    const isComplete = state.modalStep === 5;
    modalProgressSegments.querySelectorAll('.pm-seg').forEach((seg) => {
      const idx = parseInt(seg.dataset.seg || '0', 10);
      seg.classList.toggle('is-complete', isComplete);
      seg.classList.toggle('is-done', !isComplete && idx < state.modalStep);
      seg.classList.toggle('is-current', !isComplete && idx === state.modalStep);
    });

    modalStepCounter.classList.toggle('is-complete', isComplete);
    modalStepCounter.textContent = isComplete ? '✓ 04 / 04' : `0${state.modalStep} / 04`;
  }

  function renderModal() {
    if (!previewModal) return;
    const m = (COPY[state.lang] || COPY.az).modal;
    const isDirectLogin = state.modalEntry === 'login';
    const isSignedIn = state.modalStep === 5 && Boolean(state.authUser);

    if (modalClose) {
      modalClose.setAttribute('aria-label', m.closeLabel);
    }

    // Header chrome: hide Voice/Chat toggle only during pre-auth direct Login; reveal it once signed in or during intake
    const showBrandOnly = isDirectLogin && state.modalStep === 4;
    if (modalBrandMark) modalBrandMark.hidden = !showBrandOnly;
    if (modalModeTabs) modalModeTabs.hidden = showBrandOnly;

    previewModal.querySelectorAll('[data-modal-mode]').forEach((tab) => {
      const isActive = tab.dataset.modalMode === state.modalMode;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    syncProgressRail();

    // Hide all step panels & contextual headers first
    if (modalModePill) modalModePill.hidden = true;
    if (modalSelectedCrumb) modalSelectedCrumb.hidden = true;
    if (modalLoginEmblem) modalLoginEmblem.hidden = true;
    if (modalOptionsWrap) modalOptionsWrap.hidden = true;
    if (modalStepBackRow) modalStepBackRow.hidden = true;
    if (modalResults) modalResults.hidden = true;
    if (modalAuth) modalAuth.hidden = true;
    if (modalReady) modalReady.hidden = true;

    // STEP 1 — Choose Degree (01 / 04)
    if (state.modalStep === 1) {
      if (modalModePill && modalModePillText) {
        modalModePillText.textContent = state.modalMode === 'chat' ? m.modeChatLive : m.modeVoiceLive;
        modalModePill.hidden = false;
      }
      if (modalTitle) modalTitle.textContent = m.step1Title;
      if (modalStepMeta) modalStepMeta.textContent = m.step1Meta;
      if (modalOptionsWrap) modalOptionsWrap.hidden = false;
      if (modalOptions) {
        modalOptions.textContent = '';
        m.degrees.forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pm-option';

          const left = document.createElement('span');
          left.className = 'pm-option-left';
          const iconBox = document.createElement('span');
          iconBox.className = 'pm-option-icon';
          iconBox.appendChild(buildModalOptionIcon(opt.icon));

          const copy = document.createElement('span');
          copy.className = 'pm-option-copy';
          const main = document.createElement('span');
          main.className = 'pm-option-main';
          main.textContent = opt.label;
          const sub = document.createElement('span');
          sub.className = 'pm-option-sub';
          sub.textContent = opt.sub;
          copy.append(main, sub);
          left.append(iconBox, copy);

          const arrow = document.createElement('span');
          arrow.className = 'pm-option-arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '→';

          btn.append(left, arrow);
          btn.addEventListener('click', () => {
            state.selectedDegree = opt.id;
            state.modalStep = 2;
            renderModal();
            if (previewModalCard) previewModalCard.focus();
          });
          modalOptions.appendChild(btn);
        });
      }
      return;
    }

    // STEP 2 — Choose Diploma (02 / 04)
    if (state.modalStep === 2) {
      const chosenDegreeObj = m.degrees.find((d) => d.id === state.selectedDegree) || m.degrees[0];
      if (modalSelectedCrumb && chosenDegreeObj) {
        modalSelectedCrumb.textContent = chosenDegreeObj.label;
        modalSelectedCrumb.hidden = false;
      }
      if (modalTitle) modalTitle.textContent = m.step2Title;
      if (modalStepMeta) modalStepMeta.textContent = m.step2Meta;
      if (modalOptionsWrap) modalOptionsWrap.hidden = false;
      if (modalStepBackRow) modalStepBackRow.hidden = false;
      if (modalStepBackBtn) modalStepBackBtn.textContent = m.back;

      if (modalOptions) {
        modalOptions.textContent = '';
        const list = m.diplomas[state.selectedDegree] || m.diplomas.bachelor;
        list.forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pm-option';

          const left = document.createElement('span');
          left.className = 'pm-option-left';
          const iconBox = document.createElement('span');
          iconBox.className = 'pm-option-icon';
          iconBox.appendChild(buildModalOptionIcon(opt.icon));

          const copy = document.createElement('span');
          copy.className = 'pm-option-copy';
          const main = document.createElement('span');
          main.className = 'pm-option-main';
          main.textContent = opt.label;
          const sub = document.createElement('span');
          sub.className = 'pm-option-sub';
          sub.textContent = opt.sub;
          copy.append(main, sub);
          left.append(iconBox, copy);

          const arrow = document.createElement('span');
          arrow.className = 'pm-option-arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '→';

          btn.append(left, arrow);
          btn.addEventListener('click', () => {
            state.selectedDiploma = opt.id;
            state.modalStep = 3;
            renderModal();
            if (previewModalCard) previewModalCard.focus();
          });
          modalOptions.appendChild(btn);
        });
      }
      return;
    }

    // STEP 3 — Sample Shortlist (03 / 04) — Leads into Sign-In (NEVER launches call before auth)
    if (state.modalStep === 3) {
      if (modalTitle) modalTitle.textContent = m.resultsTitle;
      if (modalStepMeta) modalStepMeta.textContent = m.resultsMeta;
      if (modalResults) modalResults.hidden = false;
      if (modalSaveSignInText) modalSaveSignInText.textContent = m.saveAndSignIn;
      if (modalChangeDiplomaBtn) modalChangeDiplomaBtn.textContent = m.changeDiploma;
      if (modalResetBtn) modalResetBtn.textContent = m.reset;

      if (modalResultList) {
        modalResultList.textContent = '';
        const matches = getActiveMatches(m) || m.matches.attestat11;
        matches.forEach((item) => {
          const row = document.createElement('div');
          row.className = 'pm-match-row';

          const left = document.createElement('div');
          left.className = 'pm-match-left';

          const badge = document.createElement('span');
          badge.className = 'pm-uni-badge';
          const img = document.createElement('img');
          img.src = item.logo;
          img.alt = item.uni;
          img.className = 'pm-uni-logo';
          img.loading = 'lazy';
          img.decoding = 'async';
          badge.appendChild(img);

          const copy = document.createElement('div');
          copy.className = 'pm-match-copy';
          const nameEl = document.createElement('p');
          nameEl.className = 'pm-match-uni';
          nameEl.textContent = item.uni;
          const metaEl = document.createElement('p');
          metaEl.className = 'pm-match-meta';
          metaEl.textContent = item.meta;
          copy.append(nameEl, metaEl);

          left.append(badge, copy);

          const feeEl = document.createElement('span');
          feeEl.className = 'pm-match-fee';
          feeEl.textContent = item.fee;

          row.append(left, feeEl);
          modalResultList.appendChild(row);
        });
      }
      return;
    }

    // STEP 4 — Sign In via Google or Apple (04 / 04, or Direct Header Login)
    if (state.modalStep === 4) {
      if (modalAuth) modalAuth.hidden = false;
      const activeMatches = getActiveMatches(m);
      const showShortlistContext = !isDirectLogin && Boolean(activeMatches);

      if (modalLoginEmblem) modalLoginEmblem.hidden = !isDirectLogin;
      if (modalAuthContext) modalAuthContext.hidden = !showShortlistContext;

      if (showShortlistContext) {
        if (modalAuthMatchesPill) modalAuthMatchesPill.textContent = m.authMatchesPill;
        if (modalAuthModeTag) {
          modalAuthModeTag.textContent = state.modalMode === 'chat' ? m.authModeChat : m.authModeVoice;
        }
        if (modalAuthUniPreview) {
          modalAuthUniPreview.textContent = activeMatches.map((item) => item.uni).join(' · ');
        }
      }

      if (modalTitle && modalStepMeta) {
        if (isDirectLogin) {
          modalTitle.textContent = m.authTitleLogin;
          modalStepMeta.textContent = m.authMetaLogin;
        } else if (state.modalMode === 'chat') {
          modalTitle.textContent = m.authTitleChat;
          modalStepMeta.textContent = m.authMetaChat;
        } else {
          modalTitle.textContent = m.authTitleVoice;
          modalStepMeta.textContent = m.authMetaVoice;
        }
      }

      if (oauthNoteText) oauthNoteText.textContent = m.authNote;
      if (modalAuthBackBtn) {
        modalAuthBackBtn.textContent = isDirectLogin ? m.authBackToStart : m.authBack;
      }
      syncOAuthButtons(m);
      return;
    }

    // STEP 5 — Post-Sign-In Authenticated Launch State (ONLY place where primary Ember CTA appears)
    if (isSignedIn) {
      if (modalReady) modalReady.hidden = false;
      const isChat = state.modalMode === 'chat';
      const providerLabel = state.authUser.provider === 'apple' ? 'Apple' : 'Google';
      const email = state.authUser.provider === 'apple' ? 'leyla.m@icloud.com' : 'leyla.m@gmail.com';
      const activeMatches = getActiveMatches(m);

      if (modalTitle) modalTitle.textContent = isChat ? m.readyTitleChat : m.readyTitleVoice;
      if (modalStepMeta) modalStepMeta.textContent = isChat ? m.readyMetaChat : m.readyMetaVoice;

      if (modalAccountAvatar) modalAccountAvatar.textContent = 'LM';
      if (modalAccountName) modalAccountName.textContent = m.readyStudentName;
      if (modalAccountProvider) {
        modalAccountProvider.textContent = m.readyVerifiedVia.replace('{provider}', providerLabel);
      }
      if (modalAccountEmail) modalAccountEmail.textContent = email;
      if (modalSwitchAccountBtn) modalSwitchAccountBtn.textContent = m.readySwitchAccount;

      if (modalSavedTitle) {
        modalSavedTitle.textContent = activeMatches ? m.readySavedIntake : m.readySavedLogin;
      }
      if (modalSavedUnis) {
        modalSavedUnis.textContent = activeMatches ? activeMatches.map((item) => item.uni).join(' · ') : '';
      }

      if (modalConsoleOrb) modalConsoleOrb.hidden = isChat;
      if (modalConsoleChatIcon) modalConsoleChatIcon.hidden = !isChat;
      if (modalConsoleTag) {
        modalConsoleTag.textContent = isChat ? m.readyConsoleTagChat : m.readyConsoleTagVoice;
      }
      if (modalConsoleSub) {
        modalConsoleSub.textContent = isChat ? m.readyConsoleSubChat : m.readyConsoleSubVoice;
      }

      if (modalLaunchBtn) {
        modalLaunchBtn.disabled = state.launchPending;
      }
      if (modalLaunchText) {
        if (state.launchPending) {
          modalLaunchText.textContent = isChat ? m.launchingChat : m.launchingCall;
        } else if (isChat) {
          modalLaunchText.textContent = isDirectLogin ? m.openChatLogin : m.startChat;
        } else {
          modalLaunchText.textContent = m.startCall;
        }
      }
      if (modalLaunchArrow) {
        modalLaunchArrow.hidden = state.launchPending;
      }

      if (modalLiveNote) {
        if (state.sessionLaunched) {
          modalLiveNote.textContent = isChat ? m.liveNoteChat : m.liveNoteVoice;
          modalLiveNote.hidden = false;
        } else {
          modalLiveNote.hidden = true;
          modalLiveNote.textContent = '';
        }
      }

      if (modalReadyResetBtn) {
        modalReadyResetBtn.textContent = m.readyReset;
      }
    }
  }

  function getFocusableInModal() {
    if (!previewModalCard) return [];
    const selector = 'button:not([disabled]):not([hidden]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(previewModalCard.querySelectorAll(selector)).filter((el) => {
      if (el.closest('[hidden]')) return false;
      return el.offsetParent !== null;
    });
  }

  function openModal(mode, triggerEl) {
    if (!previewModal) return;
    closeDrawer();
    clearModalTimers();
    const isLogin = mode === 'login';
    state.modalEntry = isLogin ? 'login' : 'intake';
    state.modalMode = mode === 'chat' ? 'chat' : 'voice';
    state.modalStep = isLogin ? 4 : 1;
    state.selectedDegree = null;
    state.selectedDiploma = null;
    state.authUser = null;
    state.sessionLaunched = false;
    state.lastTrigger = triggerEl || null;
    renderModal();
    previewModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (previewModalCard) {
      previewModalCard.focus();
    } else if (modalClose) {
      modalClose.focus();
    }
  }

  function closeModal() {
    if (!previewModal || previewModal.hidden) return;
    clearModalTimers();
    previewModal.hidden = true;
    document.body.style.overflow = '';
    if (state.lastTrigger && typeof state.lastTrigger.focus === 'function') {
      state.lastTrigger.focus();
    }
  }

  if (previewModal) {
    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        if (trigger.tagName === 'A') e.preventDefault();
        openModal(trigger.dataset.openModal, trigger);
      });
    });

    previewModal.querySelectorAll('[data-modal-mode]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextMode = tab.dataset.modalMode;
        if (!nextMode || nextMode === state.modalMode) return;
        state.modalMode = nextMode;
        if (state.modalStep === 5) {
          if (launchTimer) {
            window.clearTimeout(launchTimer);
            launchTimer = null;
          }
          state.launchPending = false;
          state.sessionLaunched = false;
        }
        renderModal();
      });
    });

    if (modalStepBackBtn) {
      modalStepBackBtn.addEventListener('click', () => {
        state.modalStep = 1;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    if (modalSaveSignInBtn) {
      modalSaveSignInBtn.addEventListener('click', () => {
        state.modalEntry = 'intake';
        state.modalStep = 4;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    if (modalChangeDiplomaBtn) {
      modalChangeDiplomaBtn.addEventListener('click', () => {
        state.modalStep = 2;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    if (modalResetBtn) {
      modalResetBtn.addEventListener('click', () => {
        clearModalTimers();
        state.modalEntry = 'intake';
        state.modalStep = 1;
        state.selectedDegree = null;
        state.selectedDiploma = null;
        state.authUser = null;
        state.sessionLaunched = false;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    if (modalAuthBackBtn) {
      modalAuthBackBtn.addEventListener('click', () => {
        clearModalTimers();
        if (state.modalEntry === 'login') {
          state.modalEntry = 'intake';
          state.modalStep = 1;
        } else {
          state.modalStep = 3;
        }
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    const handleOAuthClick = (provider) => {
      if (state.oauthPending) return;
      state.oauthPending = provider;
      syncOAuthButtons((COPY[state.lang] || COPY.az).modal);

      oauthTimer = window.setTimeout(() => {
        oauthTimer = null;
        state.oauthPending = null;
        state.authUser = { provider };
        state.sessionLaunched = false;
        state.launchPending = false;
        state.modalStep = 5;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      }, 450);
    };

    if (oauthGoogleBtn) oauthGoogleBtn.addEventListener('click', () => handleOAuthClick('google'));
    if (oauthAppleBtn) oauthAppleBtn.addEventListener('click', () => handleOAuthClick('apple'));

    if (modalSwitchAccountBtn) {
      modalSwitchAccountBtn.addEventListener('click', () => {
        clearModalTimers();
        state.authUser = null;
        state.sessionLaunched = false;
        state.modalStep = 4;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    if (modalLaunchBtn) {
      modalLaunchBtn.addEventListener('click', () => {
        if (!state.authUser || state.launchPending) return;
        state.launchPending = true;
        state.sessionLaunched = false;
        renderModal();

        launchTimer = window.setTimeout(() => {
          launchTimer = null;
          state.launchPending = false;
          state.sessionLaunched = true;
          renderModal();

          const callParams = new URLSearchParams();
          callParams.set('mode', state.modalMode === 'chat' ? 'chat' : 'voice');
          callParams.set('lang', state.lang || 'az');
          if (state.authUser && state.authUser.provider) {
            callParams.set('provider', state.authUser.provider);
          }
          if (state.selectedDegree) {
            callParams.set('degree', state.selectedDegree);
          }
          if (state.selectedDiploma) {
            callParams.set('diploma', state.selectedDiploma);
          }
          window.location.href = './call.html?' + callParams.toString();
        }, 360);
      });
    }

    if (modalReadyResetBtn) {
      modalReadyResetBtn.addEventListener('click', () => {
        clearModalTimers();
        state.modalEntry = 'intake';
        state.modalStep = 1;
        state.selectedDegree = null;
        state.selectedDiploma = null;
        state.authUser = null;
        state.sessionLaunched = false;
        renderModal();
        if (previewModalCard) previewModalCard.focus();
      });
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeDrawer();
      return;
    }

    if (e.key === 'Tab' && previewModal && !previewModal.hidden) {
      const focusable = getFocusableInModal();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === previewModalCard) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ========================================================================
     ROLEO-STYLE STAGGERED UNIVERSITY LOGO ROTATION (18 logos across 6 slots)
     ======================================================================== */
  function initUniversityLogoRotation() {
    const grid = document.getElementById('uniLogoGrid');
    if (!grid) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const slots = Array.from(grid.querySelectorAll('.uni-slot'));
    if (!slots.length) return;

    // Non-adjacent organic swap sequence matching Roleo's subtle single-slot cadence
    const swapOrder = [0, 3, 1, 4, 2, 5];
    const slotIndices = slots.map(() => 0);
    let step = 0;
    let paused = false;

    grid.addEventListener('mouseenter', () => { paused = true; });
    grid.addEventListener('mouseleave', () => { paused = false; });

    window.setInterval(() => {
      if (paused || document.hidden) return;
      const slotPos = swapOrder[step % swapOrder.length];
      step += 1;

      const slot = slots[slotPos];
      if (!slot) return;
      const slides = Array.from(slot.querySelectorAll('.uni-slide'));
      if (slides.length < 2) return;

      const currentIdx = slotIndices[slotPos];
      const nextIdx = (currentIdx + 1) % slides.length;
      slotIndices[slotPos] = nextIdx;

      const outgoing = slides[currentIdx];
      const incoming = slides[nextIdx];

      outgoing.classList.remove('is-active');
      outgoing.classList.add('is-exiting');
      incoming.classList.remove('is-exiting');
      incoming.classList.add('is-active');

      window.setTimeout(() => {
        outgoing.classList.remove('is-exiting');
      }, 600);
    }, 2100);
  }

  /* ========================================================================
     ROLEO-STYLE LIVE ANIMATED HERO CHAT BUBBLES (EN / AZ / RU)
     ======================================================================== */
  const HERO_CHAT_FLOWS = {
    en: [
      {
        agent: 'Great news! Politecnico di Milano & University of Warsaw match your GPA and budget. Want your full roadmap?',
        user: 'Yes, show me.'
      },
      {
        agent: 'Checked your 11-year diploma — Warsaw & Debrecen accept it directly, no extra foundation year needed.',
        user: 'Wait, really? Let’s apply!'
      },
      {
        agent: 'All 4 documents passed our check. Ready to open Co-Pilot and submit directly in your browser?',
        user: 'Ready — let’s do it.'
      }
    ],
    az: [
      {
        agent: 'Əla xəbər! Politecnico di Milano və Varşava Universiteti sənin GPA və büdcənə uyğundur. Tam yol xəritəni görək?',
        user: 'Bəli, göstər.'
      },
      {
        agent: '11-illik Attestatını yoxladım — Varşava və Debrecen birbaşa qəbul edir, əlavə hazırlıq ili lazım deyil.',
        user: 'Əla! Gəl müraciət edək.'
      },
      {
        agent: '4 sənədinin hamısı yoxlanışdan keçdi. Co-Pilot ilə öz brauzerindən göndərməyə hazırsan?',
        user: 'Hazıram, başlayaq.'
      }
    ],
    ru: [
      {
        agent: 'Отличные новости! Politecnico di Milano и Варшавский университет подходят под твой GPA и бюджет. Показать план?',
        user: 'Да, покажи.'
      },
      {
        agent: 'Проверил 11-летний аттестат — Варшава и Дебрецен принимают напрямую, без дополнительного года Foundation.',
        user: 'Супер! Давай подаваться.'
      },
      {
        agent: 'Все 4 документа прошли проверку. Готов открыть Co-Pilot и подать заявку в своём браузере?',
        user: 'Готов — поехали.'
      }
    ]
  };

  let heroChatIdx = 0;
  let heroChatTimers = [];

  function clearHeroChatTimers() {
    heroChatTimers.forEach((id) => window.clearTimeout(id));
    heroChatTimers = [];
  }

  function initHeroLiveChat() {
    const typingEl = document.getElementById('heroTypingBubble');
    const agentEl = document.getElementById('heroAgentBubble');
    const userEl = document.getElementById('heroUserBubble');
    const agentText = document.getElementById('heroBubbleAgentText');
    const userText = document.getElementById('heroBubbleUserText');
    if (!typingEl || !agentEl || !userEl || !agentText || !userText) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setTexts = (idx) => {
      const list = HERO_CHAT_FLOWS[state.lang] || HERO_CHAT_FLOWS.en;
      const pair = list[idx % list.length];
      agentText.textContent = pair.agent;
      userText.textContent = pair.user;
    };

    if (prefersReduced) {
      setTexts(0);
      typingEl.classList.remove('is-visible');
      agentEl.classList.add('is-visible');
      userEl.classList.add('is-visible');
      return;
    }

    function runCycle(immediateFirst) {
      clearHeroChatTimers();
      setTexts(heroChatIdx);

      if (immediateFirst) {
        // Show typing briefly on initial load, then smoothly pop in the agent + student reply
        agentEl.classList.remove('is-visible');
        userEl.classList.remove('is-visible');
        typingEl.classList.add('is-visible');

        heroChatTimers.push(window.setTimeout(() => {
          typingEl.classList.remove('is-visible');
        }, 900));

        heroChatTimers.push(window.setTimeout(() => {
          agentEl.classList.add('is-visible');
        }, 1220));

        heroChatTimers.push(window.setTimeout(() => {
          userEl.classList.add('is-visible');
        }, 2350));

        heroChatTimers.push(window.setTimeout(() => {
          heroChatIdx = (heroChatIdx + 1) % HERO_CHAT_FLOWS.en.length;
          runCycle(true);
        }, 7000));
      }
    }

    // Re-sync text seamlessly when language switches
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTexts(heroChatIdx);
      });
    });

    runCycle(true);
  }

  /* ========================================================================
     BAND 3 — INTERACTIVE HOW IT WORKS (OBSIDIAN LIVE DEMO STAGE + SPOTLIGHT)
     75ms mouse hover-intent debounce · Sticky on mouse-out · 0px CLS
     Desktop WAI-ARIA Tabs · Mobile (<= 760px) Single-Open Accordion
     ======================================================================== */
  let updateHowRailFn = null;

  const STEP_DEMO_COPY = {
    en: {
      stageTags: ['VOICE INTAKE', 'RULE ENGINE', 'DOCUMENT X-RAY', 'BROWSER CO-PILOT'],
      voiceStatus: 'LIVE · 01:42 · EN / AZ / RU',
      voiceQuote: '“11-year Attestat, 92/100 GPA, aiming for Computer Science under €2,000/yr…”',
      voiceChips: ['11-yr Attestat ✓', 'GPA 92 → 3.7', 'Budget €2,000/yr', 'CS / AI'],
      radarLeft: 'OFFICIAL RULES CHECKED',
      radarRight: '2 eligible · 1 filtered',
      radar: [
        { logo: './assets/universities/warsaw.svg', seal: true, name: 'University of Warsaw', rule: '11-yr Attestat ✓ · €2,000/yr', status: '● Eligible', ok: true },
        { logo: './assets/universities/polimi.svg', seal: false, name: 'Politecnico di Milano', rule: 'GPA 3.7 ≥ 3.0 · DSU Grant', status: '● Eligible', ok: true },
        { logo: './assets/universities/tum.svg', seal: false, name: 'TU Munich', rule: 'Requires 12-yr / Studienkolleg', status: '✕ Filtered out', ok: false }
      ],
      scan: [
        { text: 'Passport valid · expires 2029', warn: false },
        { text: 'Hague e-Apostille QR verified', warn: false },
        { text: 'Missing stamp on p.2 → Flagged', warn: true },
        { text: 'PDF merged · 1.4 MB / 2 MB limit', warn: false }
      ],
      browser: {
        url: 'apply.polimi.it/portal',
        f1Lbl: 'Full Name', f1Val: 'Leyla Mammadova',
        f2Lbl: 'Student Email', f2Val: 'leyla.m@gmail.com',
        f3Lbl: 'GPA Mapped', f3Val: '3.70 / 4.0 · Eligible',
        submit: 'Submit Application ↗',
        ready: '4/4 READY',
        note: 'Verified profile fields auto-filled inside your own browser.',
        lock: '● 0 PASSWORDS SHARED'
      }
    },
    az: {
      stageTags: ['SƏSLİ QƏBUL', 'QAYDA MÜHƏRRİKİ', 'SƏNƏD SKANERİ', 'BRAUZER CO-PILOT'],
      voiceStatus: 'CANLI · 01:42 · AZ / EN / RU',
      voiceQuote: '“11-illik attestat, 92/100 GPA, illik €2,000-dək Kompüter Elmləri axtarıram…”',
      voiceChips: ['11-illik Attestat ✓', 'GPA 92 → 3.7', 'Büdcə €2,000/il', 'CS / AI'],
      radarLeft: 'RƏSMİ QAYDALAR YOXLANILDI',
      radarRight: '2 uyğun · 1 çıxarıldı',
      radar: [
        { logo: './assets/universities/warsaw.svg', seal: true, name: 'Varşava Universiteti', rule: '11-illik Attestat ✓ · €2,000/il', status: '● Uyğundur', ok: true },
        { logo: './assets/universities/polimi.svg', seal: false, name: 'Politecnico di Milano', rule: 'GPA 3.7 ≥ 3.0 · DSU Təqaüdü', status: '● Uyğundur', ok: true },
        { logo: './assets/universities/tum.svg', seal: false, name: 'TU Munich', rule: '12-illik / Studienkolleg tələb edir', status: '✕ Çıxarıldı', ok: false }
      ],
      scan: [
        { text: 'Pasport etibarlıdır · 2029', warn: false },
        { text: 'Haaqa e-Apostil QR təsdiqləndi', warn: false },
        { text: 'Səh. 2 möhür çatmır → Tutuldu', warn: true },
        { text: 'PDF birləşdirildi · 1.4 MB / 2 MB', warn: false }
      ],
      browser: {
        url: 'apply.polimi.it/portal',
        f1Lbl: 'Ad Soyad', f1Val: 'Leyla Məmmədova',
        f2Lbl: 'Şəxsi E-poçt', f2Val: 'leyla.m@gmail.com',
        f3Lbl: 'GPA Şkalası', f3Val: '3.70 / 4.0 · Uyğundur',
        submit: 'Müraciəti Göndər ↗',
        ready: '4/4 HAZIR',
        note: 'Təsdiqlənmiş məlumatlar öz brauzerində doldurulur.',
        lock: '● 0 ŞİFRƏ PAYLAŞIMI'
      }
    },
    ru: {
      stageTags: ['ГОЛОСОВОЙ ПРОФИЛЬ', 'ПРОВЕРКА ПРАВИЛ', 'СКАНЕР ДОКУМЕНТОВ', 'БРАУЗЕР CO-PILOT'],
      voiceStatus: 'LIVE · 01:42 · RU / AZ / EN',
      voiceQuote: '«11-летний аттестат, GPA 92/100, хочу на Computer Science с бюджетом до €2,000/год…»',
      voiceChips: ['Аттестат 11 лет ✓', 'GPA 92 → 3.7', 'Бюджет €2,000/год', 'CS / AI'],
      radarLeft: 'ОФИЦИАЛЬНЫЕ ПРАВИЛА',
      radarRight: '2 подходят · 1 отсеян',
      radar: [
        { logo: './assets/universities/warsaw.svg', seal: true, name: 'Варшавский университет', rule: 'Аттестат 11 лет ✓ · €2,000/год', status: '● Подходишь', ok: true },
        { logo: './assets/universities/polimi.svg', seal: false, name: 'Politecnico di Milano', rule: 'GPA 3.7 ≥ 3.0 · Стипендия DSU', status: '● Подходишь', ok: true },
        { logo: './assets/universities/tum.svg', seal: false, name: 'TU Munich', rule: 'Нужен 12 класс / Studienkolleg', status: '✕ Отсеян', ok: false }
      ],
      scan: [
        { text: 'Паспорт действителен · до 2029', warn: false },
        { text: 'Гаагский e-Апостиль QR проверен', warn: false },
        { text: 'Нет печати на стр. 2 → Найдено', warn: true },
        { text: 'PDF собран · 1.4 МБ / лимит 2 МБ', warn: false }
      ],
      browser: {
        url: 'apply.polimi.it/portal',
        f1Lbl: 'Имя и фамилия', f1Val: 'Лейла Мамедова',
        f2Lbl: 'Личная почта', f2Val: 'leyla.m@gmail.com',
        f3Lbl: 'Перевод GPA', f3Val: '3.70 / 4.0 · Подходишь',
        submit: 'Отправить заявку ↗',
        ready: '4/4 ГОТОВО',
        note: 'Проверенные поля заполняются прямо в твоём браузере.',
        lock: '● 0 ПЕРЕДАННЫХ ПАРОЛЕЙ'
      }
    }
  };

  function buildCheckIconSvg() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '20 6 9 17 4 12');
    svg.appendChild(poly);
    return svg;
  }

  function buildMiniBeaconSvg(size) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const paths = [
      ['M10 30V45L30 56V48L17.5 41V30H10Z', '#F7F4EF'],
      ['M54 30V45L34 56V48L46.5 41V30H54Z', '#F7F4EF'],
      ['M32 7Q34.6 20.4 46 23Q34.6 25.6 32 39Q29.4 25.6 18 23Q29.4 20.4 32 7Z', '#F26522'],
      ['M32 15Q33.3 21.7 39 23Q33.3 24.3 32 31Q30.7 24.3 25 23Q30.7 21.7 32 15Z', '#FFF2E2']
    ];
    paths.forEach(([d, fill]) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d);
      p.setAttribute('fill', fill);
      svg.appendChild(p);
    });
    return svg;
  }

  function buildStepDemoCanvas(idx, lang) {
    const d = STEP_DEMO_COPY[lang] || STEP_DEMO_COPY.az;
    const canvas = document.createElement('div');
    canvas.className = 'step-demo-canvas';
    canvas.setAttribute('aria-hidden', 'true');

    // Top live engine header bar
    const stageBar = document.createElement('div');
    stageBar.className = 'demo-stage-bar';
    const leftBar = document.createElement('span');
    leftBar.textContent = `PROMETHEUS · 0${idx + 1}`;
    const rightBar = document.createElement('span');
    rightBar.className = 'demo-stage-tag';
    rightBar.textContent = (d.stageTags && d.stageTags[idx]) || '';
    stageBar.append(leftBar, rightBar);

    const body = document.createElement('div');
    body.className = 'demo-stage-body';

    canvas.append(stageBar, body);

    if (idx === 0) {
      // Demo 01: Live Voice Orb + Spoken Quote + Profile Chips
      const wrap = document.createElement('div');
      wrap.className = 'demo-voice';

      const top = document.createElement('div');
      top.className = 'demo-voice-top';
      const dot = document.createElement('span');
      dot.className = 'demo-live-dot';
      const topTxt = document.createElement('span');
      topTxt.textContent = d.voiceStatus;
      top.append(dot, topTxt);

      const orbStage = document.createElement('div');
      orbStage.className = 'demo-orb-stage';
      const r1 = document.createElement('span');
      r1.className = 'demo-orb-ring';
      const r2 = document.createElement('span');
      r2.className = 'demo-orb-ring demo-orb-ring-2';
      const core = document.createElement('div');
      core.className = 'demo-orb-core';
      for (let b = 0; b < 5; b += 1) {
        const bar = document.createElement('span');
        bar.className = 'demo-eq-bar';
        core.appendChild(bar);
      }
      orbStage.append(r1, r2, core);

      const quote = document.createElement('p');
      quote.className = 'demo-voice-quote';
      quote.textContent = d.voiceQuote;

      const chips = document.createElement('div');
      chips.className = 'demo-chips-row';
      d.voiceChips.forEach((chipText, ci) => {
        const chip = document.createElement('span');
        chip.className = ci === 0 ? 'demo-chip demo-chip-em' : 'demo-chip';
        chip.textContent = chipText;
        chips.appendChild(chip);
      });

      wrap.append(top, orbStage, quote, chips);
      body.appendChild(wrap);
      return canvas;
    }

    if (idx === 1) {
      // Demo 02: Deterministic University Match Radar
      const summary = document.createElement('div');
      summary.className = 'demo-radar-summary';
      const sLeft = document.createElement('span');
      sLeft.textContent = d.radarLeft;
      const sRight = document.createElement('strong');
      sRight.textContent = d.radarRight;
      summary.append(sLeft, sRight);

      const radar = document.createElement('div');
      radar.className = 'demo-radar';

      d.radar.forEach((item) => {
        const row = document.createElement('div');
        row.className = item.ok ? 'demo-radar-row' : 'demo-radar-row is-filtered';

        const left = document.createElement('div');
        left.className = 'demo-radar-left';

        const img = document.createElement('img');
        img.src = item.logo;
        img.alt = '';
        img.className = item.seal ? 'demo-uni-mark is-seal' : 'demo-uni-mark';

        const meta = document.createElement('div');
        const name = document.createElement('div');
        name.className = 'demo-uni-name';
        name.textContent = item.name;
        const rule = document.createElement('div');
        rule.className = 'demo-uni-rule';
        rule.textContent = item.rule;
        meta.append(name, rule);

        left.append(img, meta);

        const st = document.createElement('span');
        st.className = item.ok ? 'demo-status demo-status-ok' : 'demo-status demo-status-no';
        st.textContent = item.status;

        row.append(left, st);
        radar.appendChild(row);
      });

      body.append(summary, radar);
      return canvas;
    }

    if (idx === 2) {
      // Demo 03: AI Document X-Ray Scanner
      const scanner = document.createElement('div');
      scanner.className = 'demo-scanner';

      const sheet = document.createElement('div');
      sheet.className = 'demo-doc-sheet';
      const head = document.createElement('div');
      head.className = 'demo-doc-head';
      const ext = document.createElement('span');
      ext.className = 'demo-doc-ext';
      ext.textContent = 'PDF · A4';
      const qr = document.createElement('span');
      qr.className = 'demo-doc-qr';
      head.append(ext, qr);

      const l1 = document.createElement('span'); l1.className = 'demo-doc-line';
      const l2 = document.createElement('span'); l2.className = 'demo-doc-line med';
      const l3 = document.createElement('span'); l3.className = 'demo-doc-line';
      const l4 = document.createElement('span'); l4.className = 'demo-doc-line short';
      const l5 = document.createElement('span'); l5.className = 'demo-doc-line med';

      const stamp = document.createElement('span');
      stamp.className = 'demo-doc-stamp';
      stamp.textContent = 'SCAN';

      const beam = document.createElement('span');
      beam.className = 'demo-scan-beam';

      sheet.append(head, l1, l2, l3, l4, l5, stamp, beam);

      const list = document.createElement('div');
      list.className = 'demo-scan-list';
      d.scan.forEach((entry) => {
        const item = document.createElement('div');
        item.className = entry.warn ? 'demo-scan-item is-warn' : 'demo-scan-item';
        const sym = document.createElement('span');
        sym.className = entry.warn ? 'demo-scan-dot-warn' : 'demo-scan-dot-ok';
        sym.textContent = entry.warn ? '!' : '✓';
        const txt = document.createElement('span');
        txt.textContent = entry.text;
        item.append(sym, txt);
        list.appendChild(item);
      });

      scanner.append(sheet, list);
      body.appendChild(scanner);
      return canvas;
    }

    // Demo 04: Co-Pilot Browser Autofill Split
    const b = d.browser;
    const browser = document.createElement('div');
    browser.className = 'demo-browser';

    const bar = document.createElement('div');
    bar.className = 'demo-browser-bar';
    const dots = document.createElement('span');
    dots.className = 'demo-dots';
    dots.append(document.createElement('span'), document.createElement('span'), document.createElement('span'));
    const url = document.createElement('span');
    url.className = 'demo-url';
    url.textContent = b.url;
    bar.append(dots, url);

    const split = document.createElement('div');
    split.className = 'demo-browser-split';

    const form = document.createElement('div');
    form.className = 'demo-portal-form';
    [
      [b.f1Lbl, b.f1Val],
      [b.f2Lbl, b.f2Val],
      [b.f3Lbl, b.f3Val]
    ].forEach(([lbl, val]) => {
      const f = document.createElement('div');
      f.className = 'demo-field';
      const l = document.createElement('span');
      l.className = 'demo-field-lbl';
      l.textContent = lbl;
      const v = document.createElement('span');
      v.className = 'demo-field-val';
      v.textContent = val;
      f.append(l, v);
      form.appendChild(f);
    });

    const submit = document.createElement('span');
    submit.className = 'demo-submit-btn';
    submit.textContent = b.submit;
    form.appendChild(submit);

    const rail = document.createElement('div');
    rail.className = 'demo-copilot-rail';

    const topGroup = document.createElement('div');
    topGroup.style.display = 'flex';
    topGroup.style.flexDirection = 'column';
    topGroup.style.gap = '9px';

    const cpHead = document.createElement('div');
    cpHead.className = 'demo-copilot-head';
    cpHead.appendChild(buildMiniBeaconSvg(18));
    const cpName = document.createElement('span');
    cpName.textContent = 'Co-Pilot';
    cpHead.appendChild(cpName);

    const cpBadge = document.createElement('span');
    cpBadge.className = 'demo-copilot-badge';
    cpBadge.textContent = b.ready;

    const cpNote = document.createElement('p');
    cpNote.className = 'demo-copilot-note';
    cpNote.textContent = b.note;

    topGroup.append(cpHead, cpBadge, cpNote);

    const lock = document.createElement('span');
    lock.className = 'demo-copilot-lock';
    lock.textContent = b.lock;

    rail.append(topGroup, lock);
    split.append(form, rail);
    browser.append(bar, split);
    body.appendChild(browser);
    return canvas;
  }

  function renderHowItWorksContent() {
    const howDict = (COPY[state.lang] || COPY.az).how;
    if (!howDict || !Array.isArray(howDict.details)) return;

    const listEl = document.getElementById('howStepsList');
    if (listEl && howDict.tablistLabel) {
      listEl.setAttribute('aria-label', howDict.tablistLabel);
    }

    howDict.details.forEach((detail, idx) => {
      // Left-spine expanded copy + mobile inline demo
      const copyHost = document.querySelector(`[data-step-copy="${idx}"]`);
      if (copyHost) {
        copyHost.textContent = '';

        const pad = document.createElement('div');
        pad.className = 'how-step-expand-pad';

        const lead = document.createElement('p');
        lead.className = 'step-panel-lead';
        lead.textContent = detail.lead;

        const ul = document.createElement('ul');
        ul.className = 'step-bullets';
        detail.bullets.forEach((text) => {
          const li = document.createElement('li');
          const icon = document.createElement('span');
          icon.className = 'step-bullet-check';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = '✓';
          const span = document.createElement('span');
          span.className = 'step-bullet-text';
          span.textContent = text;
          li.append(icon, span);
          ul.appendChild(li);
        });

        const pill = document.createElement('span');
        pill.className = 'step-outcome-pill';
        pill.appendChild(buildCheckIconSvg());
        const pillText = document.createElement('span');
        pillText.textContent = detail.badge;
        pill.appendChild(pillText);

        const mobileDemo = document.createElement('div');
        mobileDemo.className = 'how-mobile-demo';
        mobileDemo.appendChild(buildStepDemoCanvas(idx, state.lang));

        pad.append(lead, ul, pill, mobileDemo);
        copyHost.appendChild(pad);
      }

      // Horizontal stage panel: Left rich editorial copy + Right live animated product demo (0px CLS)
      const panel = document.querySelector(`[data-step-panel="${idx}"]`);
      if (panel) {
        panel.textContent = '';

        const stageCard = document.createElement('div');
        stageCard.className = 'how-stage-card';

        const copyCol = document.createElement('div');
        copyCol.className = 'how-stage-copy';

        const kicker = document.createElement('span');
        kicker.className = 'how-stage-kicker';
        kicker.textContent = detail.kicker;

        const titleEl = document.createElement('h3');
        titleEl.className = 'how-stage-title';
        titleEl.textContent = howDict[`s${idx + 1}Title`] || '';

        const lead = document.createElement('p');
        lead.className = 'step-panel-lead';
        lead.textContent = detail.lead;

        const ul = document.createElement('ul');
        ul.className = 'step-bullets';
        detail.bullets.forEach((text) => {
          const li = document.createElement('li');
          const icon = document.createElement('span');
          icon.className = 'step-bullet-check';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = '✓';
          const span = document.createElement('span');
          span.className = 'step-bullet-text';
          span.textContent = text;
          li.append(icon, span);
          ul.appendChild(li);
        });

        const pill = document.createElement('span');
        pill.className = 'step-outcome-pill';
        pill.appendChild(buildCheckIconSvg());
        const pillText = document.createElement('span');
        pillText.textContent = detail.badge;
        pill.appendChild(pillText);

        copyCol.append(kicker, titleEl, lead, ul, pill);

        const demo = buildStepDemoCanvas(idx, state.lang);
        stageCard.append(copyCol, demo);
        panel.appendChild(stageCard);
      }
    });

    if (typeof updateHowRailFn === 'function') {
      window.requestAnimationFrame(updateHowRailFn);
    }
  }

  function initHowItWorks() {
    const shellEl = document.getElementById('howStepsShell');
    const listEl = document.getElementById('howStepsList');
    const stageEl = document.getElementById('stepsStage');
    const railEl = document.getElementById('stepsRailActive');
    const counterEl = document.getElementById('howStepCounter');
    const triggers = Array.from(document.querySelectorAll('[data-step-trigger]'));
    const slots = Array.from(document.querySelectorAll('[data-step-slot]'));
    const panels = Array.from(document.querySelectorAll('[data-step-panel]'));
    if (!listEl || !triggers.length) return;

    const mobileMq = window.matchMedia('(max-width: 760px)');
    let hoverTimer = null;

    function updateRail() {
      if (!railEl) return;
      const activeSlot = slots[state.howStep];
      if (!activeSlot) return;
      const left = activeSlot.offsetLeft;
      const width = activeSlot.offsetWidth;
      railEl.style.width = `${width}px`;
      railEl.style.transform = `translateX(${left}px)`;
    }

    updateHowRailFn = updateRail;

    function syncAriaMode() {
      const isMobile = mobileMq.matches;
      if (isMobile) {
        listEl.removeAttribute('role');
        listEl.removeAttribute('aria-orientation');
        if (stageEl) stageEl.hidden = true;
      } else {
        listEl.setAttribute('role', 'tablist');
        listEl.setAttribute('aria-orientation', 'horizontal');
        if (stageEl) stageEl.hidden = false;
      }

      triggers.forEach((btn, idx) => {
        const isActive = idx === state.howStep;
        if (isMobile) {
          btn.removeAttribute('role');
          btn.removeAttribute('aria-selected');
          btn.setAttribute('aria-expanded', String(isActive));
          btn.setAttribute('aria-controls', `step-expand-${idx + 1}`);
          btn.removeAttribute('tabindex');
        } else {
          btn.setAttribute('role', 'tab');
          btn.removeAttribute('aria-expanded');
          btn.setAttribute('aria-selected', String(isActive));
          btn.setAttribute('aria-controls', `step-panel-${idx + 1}`);
          btn.setAttribute('tabindex', isActive ? '0' : '-1');
        }
      });

      window.requestAnimationFrame(updateRail);
    }

    function setActiveStep(idx, moveFocus) {
      if (idx < 0 || idx >= triggers.length) return;
      state.howStep = idx;

      if (counterEl) {
        counterEl.textContent = `0${idx + 1} / 0${triggers.length}`;
      }

      slots.forEach((slot, i) => slot.classList.toggle('is-active', i === idx));
      triggers.forEach((btn, i) => {
        const isActive = i === idx;
        btn.classList.toggle('is-active', isActive);
        if (mobileMq.matches) {
          btn.setAttribute('aria-expanded', String(isActive));
        } else {
          btn.setAttribute('aria-selected', String(isActive));
          btn.setAttribute('tabindex', isActive ? '0' : '-1');
        }
      });
      panels.forEach((panel, i) => {
        const isActive = i === idx;
        panel.classList.toggle('is-active', isActive);
        panel.setAttribute('aria-hidden', String(!isActive));
      });

      window.requestAnimationFrame(updateRail);

      if (moveFocus && triggers[idx]) {
        triggers[idx].focus();
      }
    }

    slots.forEach((slot, idx) => {
      // Hover anywhere on the horizontal step card with 75ms hover-intent debounce (sticky on mouse-out)
      slot.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || mobileMq.matches) return;
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(() => {
          setActiveStep(idx, false);
        }, 75);
      });

      slot.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        window.clearTimeout(hoverTimer);
      });
    });

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        window.clearTimeout(hoverTimer);
        setActiveStep(idx, false);
      });

      btn.addEventListener('keydown', (e) => {
        if (mobileMq.matches) return;
        let nextIdx = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % triggers.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + triggers.length) % triggers.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = triggers.length - 1;

        if (nextIdx !== null) {
          e.preventDefault();
          window.clearTimeout(hoverTimer);
          setActiveStep(nextIdx, true);
        }
      });
    });

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateRail());
      ro.observe(listEl);
      slots.forEach((s) => ro.observe(s));
    } else {
      window.addEventListener('resize', updateRail);
    }

    if (mobileMq.addEventListener) {
      mobileMq.addEventListener('change', syncAriaMode);
    } else if (mobileMq.addListener) {
      mobileMq.addListener(syncAriaMode);
    }

    // Cursor-tracking warm radial spotlight across the stage card
    if (shellEl) {
      shellEl.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = shellEl.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        shellEl.style.setProperty('--mx', `${x.toFixed(1)}%`);
        shellEl.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    }

    setActiveStep(state.howStep, false);
    syncAriaMode();
    window.addEventListener('load', updateRail);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateRail);
    }
  }

  /* ========================================================================
     BAND 6 — SCROLL-TRIGGERED 3-CARD DECK SHUFFLE / DEAL-OUT
     Left & right cards stay tucked neatly behind the center Smart Bundle
     and smoothly fan outward as soon as the user scrolls to #pricing.
     ======================================================================== */
  function initPricingDeckShuffle() {
    const cluster = document.getElementById('pricingCluster');
    if (!cluster) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      cluster.classList.add('is-dealt');
      return;
    }

    cluster.classList.add('is-deck-ready');

    let dealt = false;
    const dealDeck = () => {
      if (dealt) return;
      dealt = true;
      window.requestAnimationFrame(() => {
        cluster.classList.add('is-dealt');
      });
    };

    const isVisibleNow = () => {
      const rect = cluster.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
    };

    if (isVisibleNow()) {
      window.setTimeout(dealDeck, 120);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dealDeck();
          observer.disconnect();
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -20px 0px' });

    observer.observe(cluster);

    // Belt-and-suspenders scroll fallback so cards never stay stuck stacked
    const onScroll = () => {
      if (isVisibleNow()) {
        dealDeck();
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ========================================================================
     INITIALIZE
     ======================================================================== */
  applyTranslations();
  initHowItWorks();
  initPricingDeckShuffle();
  initUniversityLogoRotation();
  initHeroLiveChat();
})();
