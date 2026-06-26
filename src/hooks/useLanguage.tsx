import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'ar'

export const translations = {
  en: {
    // metadata
    title: 'Shadow Killer — Social Deduction Game',
    description: 'A thrilling multiplayer social deduction game. Unmask the hidden killer before it\'s too late.',
    
    // home page
    logoTitleShadow: 'Shadow',
    logoTitleKiller: 'Killer',
    bloodSubtitle: "Don't trust anyone. One among you hides in the shadows. Find the killer... before it's too late.",
    badgeMode: 'Multiplayer Social Deduction',
    badgeTime: 'Real-time',
    createRoomBtn: 'Create New Room',
    joinCodeBtn: 'Join with Code',
    backBtn: 'Back',
    createGameHeader: 'Create a New Game',
    createGameDesc: 'A room will be created. Share the code with friends.',
    joinGameHeader: 'Join a Game',
    joinGameDesc: 'Enter the room code shared by your friend.',
    roomCodePlaceholder: 'ROOM CODE',
    createRoomBtnSubmit: 'Create Room',
    joinRoomBtnSubmit: 'Join Room',
    roomNotFound: 'Room not found. Check the code.',
    failedCreateRoom: 'Failed to create room. Try again.',
    failedJoinRoom: 'Failed to join room. Try again.',
    enterRoomCode: 'Enter a room code',
    
    // feature cards
    card1Title: 'Night Strikes',
    card1Desc: 'The killer stalks in darkness. Choose a victim before dawn breaks.',
    card2Title: 'Deduce & Discuss',
    card2Desc: 'Debate with others. Analyze behavior. Trust no one completely.',
    card3Title: 'Vote to Survive',
    card3Desc: 'Cast your vote to eliminate the suspect. Get it wrong, and the killer wins.',
    
    // how to play
    howToPlayTitle: 'How to Play',
    step1: 'Create a room and share the code with friends',
    step2: 'Roles are secretly assigned — one becomes the Killer',
    step3: 'At night, the Killer eliminates a citizen',
    step4: 'During the day, discuss and vote to eliminate a suspect',
    step5: 'Citizens win by finding the Killer. Killer wins by surviving.',
    footerText: 'Shadow Killer — A Social Deduction Game',
    
    // game topbar
    roundText: 'Round',
    onlineText: 'online',
    
    // lobby screen
    waitingPlayers: 'Waiting for Players',
    lobbyDesc: 'Share the room code with your friends. The game needs at least 2 players.',
    playerJoined: 'player joined',
    playersJoined: 'players joined',
    linkCopied: 'Link Copied!',
    copyInvite: 'Copy Invite Link',
    readyHost: 'Ready! Press Start in the sidebar.',
    
    // game over screen
    youWin: 'You Win!',
    youLost: 'You Lost',
    citizensPrevailed: 'The Citizens prevailed',
    killerEscaped: 'The Killer escaped',
    youWereKiller: 'You were the Killer',
    youWereCitizen: 'You were a Citizen',
    homeBtn: 'Home',
    playAgainBtn: 'Play Again',
    
    // role reveal
    roleRevealing: 'Your role is being revealed...',
    youAre: 'You are',
    theKiller: 'The Killer',
    aCitizen: 'A Citizen',
    killerMission: 'Eliminate the citizens one by one. Stay hidden, blend in, and strike when no one suspects you.',
    citizenMission: 'Find the killer among the group. Discuss, deduce, and vote to eliminate the threat before it eliminates you.',
    understandBtn: 'I Understand',
    
    // night phase
    youAreDead: 'You Are Dead',
    deadDesc: 'The night falls without you. Wait for morning.',
    nightPhaseTitle: 'Night Phase',
    chooseTarget: 'Choose Your Target',
    eliminateOne: 'Eliminate one citizen while everyone sleeps.',
    noTargets: 'No targets available.',
    nightFalls: 'Night Falls',
    nightFallsDesc: 'Close your eyes. The killer is making their move...',
    dawnApproaches: 'Stay silent. Dawn approaches.',
    
    // day phase
    someoneKilled: 'Someone Has Been Killed',
    foundDead: 'was found dead this morning.',
    continueDiscussion: 'Continue to Discussion',
    deadObserve: 'You can observe but cannot vote.',
    votingPhaseTitle: 'Voting Phase',
    voteToEliminate: 'Vote to Eliminate',
    whoIsKiller: 'Who do you think is the killer?',
    noOneVote: 'No one to vote for.',
    wasEliminated: 'was eliminated',
    theyWere: 'They were a',
    discussionPhaseTitle: 'Discussion Phase',
    discussionDesc: 'Discuss with the group. Use the chat to share your suspicions.',
    useChatPanel: 'Use the chat panel to discuss',
    
    // chat panel
    chatHeader: 'Chat',
    noMessages: 'No messages yet',
    deadCantChat: 'Dead players cannot chat',
    chatStartsSoon: 'Chat available when game starts',
    gameOver: 'Game is over',
    typeMessage: 'Type a message...',
    
    // player list
    playersHeader: 'Players',
    waitingPlayersList: 'Waiting for players...',
    youSuffix: ' (you)',
    hostLabel: 'Host',
    deadLabel: 'Dead',
    aliveLabel: 'Alive',
    startGameBtn: 'Start Game',
    needMinPlayers: 'Need at least 2 players',
    
    // auth / errors
    signInRequired: 'Sign In Required',
    signInDesc: 'You need to sign in to join this game room.',
    signInBtn: 'Sign In to Play',
    roomNotFoundHeader: 'Room Not Found',
    roomNotFoundDesc: 'This game room does not exist or has ended.',
    backHomeBtn: 'Back to Home',
    loadingGame: 'Loading game...',
  },
  ar: {
    // metadata
    title: 'قاتل الظلال — لعبة الاستنتاج الاجتماعي',
    description: 'لعبة استنتاج اجتماعي مثيرة متعددة اللاعبين. اكشف القاتل الخفي قبل فوات الأوان.',
    
    // home page
    logoTitleShadow: 'قاتل',
    logoTitleKiller: 'الظلال',
    bloodSubtitle: "لا تثق بأحد. هناك قاتل يختبئ بينكم في الظلال. اكتشف القاتل... قبل فوات الأوان.",
    badgeMode: 'استنتاج اجتماعي جماعي',
    badgeTime: 'وقت فعلي',
    createRoomBtn: 'إنشاء غرفة جديدة',
    joinCodeBtn: 'الانضمام برمز',
    backBtn: 'رجوع',
    createGameHeader: 'إنشاء لعبة جديدة',
    createGameDesc: 'سيتم إنشاء غرفة جديدة. شارك الرمز مع أصدقائك للعب.',
    joinGameHeader: 'الانضمام إلى لعبة',
    joinGameDesc: 'أدخل رمز الغرفة الذي شاركه صديقك معك.',
    roomCodePlaceholder: 'رمز الغرفة',
    createRoomBtnSubmit: 'إنشاء الغرفة',
    joinRoomBtnSubmit: 'انضمام للغرفة',
    roomNotFound: 'الغرفة غير موجودة. تحقق من الرمز المكتوب.',
    failedCreateRoom: 'فشل إنشاء الغرفة. حاول مرة أخرى.',
    failedJoinRoom: 'فشل الانضمام للغرفة. حاول مرة أخرى.',
    enterRoomCode: 'أدخل رمز الغرفة أولاً',
    
    // feature cards
    card1Title: 'ضربات الليل',
    card1Desc: 'يتربص القاتل في عتمة الظلام. اختر ضحية مناسبة قبل طلوع الفجر.',
    card2Title: 'الاستنتاج والنقاش',
    card2Desc: 'ناقش وحلّل سلوكيات اللاعبين الآخرين. لا تثق في أي شخص تماماً.',
    card3Title: 'التصويت للبقاء',
    card3Desc: 'صوت لإقصاء المشتبه به. إذا أخطأت في الاختيار، سيفوز القاتل.',
    
    // how to play
    howToPlayTitle: 'طريقة اللعب',
    step1: 'أنشئ غرفة وشارك رمز الدخول مع أصدقائك',
    step2: 'يتم تعيين الأدوار سراً - ويصبح أحد اللاعبين هو القاتل الخفي',
    step3: 'في الليل، يقوم القاتل باختيار مواطن للقضاء عليه',
    step4: 'خلال النهار، يتناقش الجميع ويصوتون لإقصاء المشتبه به',
    step5: 'يفوز المواطنون إذا كشفوا القاتل. ويفتك القاتل بالجميع ويفوز بالبقاء.',
    footerText: 'قاتل الظلال — لعبة الاستنتاج الاجتماعي والغموض الممتعة',
    
    // game topbar
    roundText: 'الجولة',
    onlineText: 'متصل',
    
    // lobby screen
    waitingPlayers: 'بانتظار انضمام اللاعبين',
    lobbyDesc: 'شارك رمز الغرفة مع أصدقائك. تحتاج اللعبة إلى لاعبين على الأقل للبدء.',
    playerJoined: 'لاعب انضم',
    playersJoined: 'لاعبين انضموا',
    linkCopied: 'تم نسخ الرابط!',
    copyInvite: 'نسخ رابط الدعوة',
    readyHost: 'جاهز! اضغط ابدأ اللعبة في الشريط الجانبي.',
    
    // game over screen
    youWin: 'لقد انتصرت!',
    youLost: 'لقد خسرت',
    citizensPrevailed: 'انتصر المواطنون وكشفوا الحقيقة',
    killerEscaped: 'نجح القاتل في الإفلات والقضاء على الجميع',
    youWereKiller: 'لقد كنت القاتل الخفي',
    youWereCitizen: 'لقد كنت مواطناً بريئاً',
    homeBtn: 'الرئيسية',
    playAgainBtn: 'اللعب مجدداً',
    
    // role reveal
    roleRevealing: 'يتم الكشف عن دورك السري الآن...',
    youAre: 'دورك هو',
    theKiller: 'القاتل الخفي',
    aCitizen: 'مواطن بريء',
    killerMission: 'اقضِ على المواطنين واحداً تلو الآخر. ابقَ متخفياً، وتسلل واضرب عندما لا يشك بك أحد.',
    citizenMission: 'ابحث عن القاتل بين اللاعبين. ناقش واستنتج وصوت لإقصاء التهديد قبل أن يقضي عليك.',
    understandBtn: 'لقد فهمت دوري',
    
    // night phase
    youAreDead: 'لقد لقيت حتفك',
    deadDesc: 'يسدل الليل ظلاله بدونك. انتظر طلوع الصباح لمشاهدة مجريات اللعب.',
    nightPhaseTitle: 'مرحلة الليل',
    chooseTarget: 'اختر هدفك التالي',
    eliminateOne: 'اقضِ على مواطن واحد بينما يغط الجميع في النوم.',
    noTargets: 'لا توجد أهداف متاحة حالياً.',
    nightFalls: 'حلّ الليل المظلم',
    nightFallsDesc: 'أغمض عينيك. القاتل يبحث عن ضحيته ويقوم بحركته الآن...',
    dawnApproaches: 'ابقَ صامتاً. الفجر يقترب ومصير أحدهم سيُكشف.',
    
    // day phase
    someoneKilled: 'لقد قُتل أحدهم الليلة!',
    foundDead: 'عُثر عليه جثة هامدة هذا الصباح.',
    continueDiscussion: 'المتابعة إلى ساحة النقاش',
    deadObserve: 'أنت ميت الآن. يمكنك مشاهدة اللعبة ولكن لا يمكنك التصويت.',
    votingPhaseTitle: 'مرحلة التصويت الحاسمة',
    voteToEliminate: 'صوت لإقصاء أحد المشتبه بهم',
    whoIsKiller: 'من تعتقد أنه القاتل الخفي المتخفي بيننا؟',
    noOneVote: 'لا يوجد أحد متاح للتصويت له.',
    wasEliminated: 'تم إقصاؤه من اللعبة بالتصويت',
    theyWere: 'لقد كان دورهم هو',
    discussionPhaseTitle: 'مرحلة النقاش والتحقيق',
    discussionDesc: 'تناقش مع المجموعة بذكاء. استخدم الدردشة لمشاركة شكوكك وكشف الخدع.',
    useChatPanel: 'استخدم لوحة الدردشة للنقاش والتحقيق',
    
    // chat panel
    chatHeader: 'الدردشة',
    noMessages: 'لا توجد رسائل بعد. ابدأ الكلام!',
    deadCantChat: 'اللاعبون الأموات لا يمكنهم التحدث مع الأحياء',
    chatStartsSoon: 'الدردشة ستكون متاحة فور بدء اللعبة',
    gameOver: 'انتهت اللعبة بالكامل',
    typeMessage: 'اكتب رسالة هنا...',
    
    // player list
    playersHeader: 'قائمة اللاعبين',
    waitingPlayersList: 'بانتظار دخول اللاعبين...',
    youSuffix: ' (أنت)',
    hostLabel: 'المضيف',
    deadLabel: 'ميت',
    aliveLabel: 'حي',
    startGameBtn: 'ابدأ اللعبة الآن',
    needMinPlayers: 'تحتاج إلى لاعبين على الأقل للبدء',
    
    // auth / errors
    signInRequired: 'يجب تسجيل الدخول أولاً',
    signInDesc: 'تحتاج إلى تسجيل الدخول لتتمكن من الانضمام واللعب في الغرفة.',
    signInBtn: 'سجل دخولك للعب',
    roomNotFoundHeader: 'لم يتم العثور على الغرفة',
    roomNotFoundDesc: 'هذه الغرفة غير موجودة، أو قد انتهت اللعبة فيها بالفعل.',
    backHomeBtn: 'العودة للرئيسية',
    loadingGame: 'جاري تحميل تفاصيل اللعبة...',
  }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: keyof typeof translations['en']) => string
  isRtl: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('shadow_killer_lang')
      if (saved === 'ar' || saved === 'en') return saved
    }
    return 'en'
  })

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('shadow_killer_lang', lang)
    }
  }

  const isRtl = language === 'ar'

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const html = document.documentElement
      html.setAttribute('lang', language)
      html.setAttribute('dir', isRtl ? 'rtl' : 'ltr')
    }
  }, [language, isRtl])

  const t = (key: keyof typeof translations['en']): string => {
    return translations[language][key] || translations['en'][key] || ''
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
