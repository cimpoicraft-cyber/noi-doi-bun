export type CategoryId =
  | 'dirty-talk'
  | 'preludiu'
  | 'pozitii'
  | 'roleplay'
  | 'dominare'
  | 'senzorial'
  | 'locuri-riscante'
  | 'zaruri-pedepse'
  | 'adevar-provocare'
  | 'seara-weekend';

export type IntensityLevel = 1 | 2 | 3 | 4 | 5;

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  tone: string;
}

export interface Challenge {
  id: string;
  category: CategoryId;
  intensity: IntensityLevel;
  title: string;
  description: string; // Supports {active} and {target} placeholders
  ruleOrTimer?: string;
  durationSeconds?: number;
  kamasutraPoseId?: string;
  isAI?: boolean;
  createdAt?: string;
}

export type FantasyChoice = 'da' | 'poate' | 'nu';

export interface FantasyItem {
  id: string;
  title: string;
  description: string;
  intensity: IntensityLevel;
  group: string;
}

export interface FantasyCombo {
  title: string;
  scenario: string;
  rule: string;
  usedFantasies: string[];
}

export interface HistoryEntry {
  id: string;
  challengeId: string;
  title: string;
  description: string;
  category: CategoryId;
  intensity: IntensityLevel;
  activePartner: string;
  targetPartner: string;
  completedAt: string;
  status: 'completed' | 'skipped' | 'later';
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  rating: number; // 1 to 5 flames
  tags: string[];
  author: string;
}

export interface PartnerProfile {
  name: string;
  maxIntensity: IntensityLevel;
  preferences: string;
  gender?: 'male' | 'female';
}

export type NotificationTypeKey =
  | 'secretChallenges'
  | 'dailyChallenge'
  | 'eveningCountdown'
  | 'coupons'
  | 'calendar'
  | 'specialDates'
  | 'afterCheckIn'
  | 'partnerActivity';

export interface NotificationPreferences {
  discreetMode: boolean;
  discreetAlias: string;
  discreetIcon: 'notes' | 'brand';
  quietHoursEnabled: boolean;
  quietStart: string; // HH:MM
  quietEnd: string; // HH:MM
  dailyChallengeTime: string; // HH:MM
  calendarLeadMinutes: number;
  checkInDelayMinutes: number;
  timezone: string;
  types: Record<NotificationTypeKey, boolean>;
}

export interface AppSettings {
  pinEnabled: boolean;
  pinCode: string;
  biometricEnabled: boolean;
  biometricCredentialId?: string;
  safeword: string;
  disguiseMode: boolean;
  hasSeenWelcome: boolean;
  notificationsEnabled?: boolean;
  notifications?: NotificationPreferences;
}

export interface SecretChallenge {
  id: string;
  fromPartnerIndex: 0 | 1;
  toPartnerIndex: 0 | 1;
  teaserMessage: string;
  title: string;
  description: string;
  intensity: IntensityLevel;
  status: 'pending' | 'accepted' | 'later' | 'dismissed';
  createdAt: string;
  presetId?: string;
}

export interface EveningCountdown {
  enabled: boolean;
  targetTime: string; // HH:MM
  targetTimestamp: number;
  customNote?: string;
}

export interface CoupleCoupon {
  id: string;
  presetId?: string;
  title: string;
  description: string;
  intensity: IntensityLevel;
  fromPartnerIndex: 0 | 1;
  toPartnerIndex: 0 | 1;
  status: 'available' | 'redeemed';
  createdAt: string;
  redeemedAt?: string;
  isCustom?: boolean;
}

export interface RewardState {
  points: number;
  lastDailyCheckInDate: string;
  claimedSurpriseIds: string[];
}

export interface StoryChapter {
  chapterNumber: number;
  title: string;
  content: string;
  intensity: IntensityLevel;
  directionNote?: string;
}

export interface EroticStory {
  id: string;
  title: string;
  setting: string;
  scenario: string;
  initiator: string;
  intensity: IntensityLevel;
  chapters: StoryChapter[];
  createdAt: string;
  updatedAt: string;
}

export interface BucketListItem {
  id: string;
  title: string;
  description: string;
  intensity: IntensityLevel;
  completed: boolean;
  completedDate?: string;
  note?: string;
  isCustom?: boolean;
}

export type WishlistCategory =
  | 'lenjerie'
  | 'costume'
  | 'jucarii'
  | 'accesorii';

export interface WishlistItem {
  id: string;
  category: WishlistCategory;
  title: string;
  description: string;
  intensity: IntensityLevel;
  note: string;
  addedBy: string;
  status: 'dorim' | 'cumparat' | 'incercat';
  updatedAt?: string;
  isCustom?: boolean;
}

export type PlaylistMood = 'romantic' | 'obraznic' | 'wild' | 'relaxare';

export interface CustomPlaylistTrack {
  id: string;
  mood: PlaylistMood;
  artist: string;
  title: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  intensity: IntensityLevel;
  hotReaction: string;
}

export interface QuizState {
  p1Answers: Record<string, string>;
  p2Answers: Record<string, string>;
  p1GuessesForP2: Record<string, string>;
  p2GuessesForP1: Record<string, string>;
}

export interface AfterCheckIn {
  id: string;
  date: string;
  author: string;
  rating: number; // 1..5
  likedMost: string;
  repeatNext: string;
  changeNext: string;
}

export interface SmartRecommendation {
  id: string;
  title: string;
  description: string;
  reason: string;
  category: CategoryId;
  intensity: IntensityLevel;
  ruleOrTimer?: string;
  durationSeconds?: number;
  createdAt: string;
}

export interface CalendarEveningEvent {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  title: string;
  note: string;
  suggestedIdea: string;
  intensity: IntensityLevel;
  reminderEnabled: boolean;
}

export interface SpecialDatesConfig {
  anniversary: string;
  p1Birthday: string;
  p2Birthday: string;
}

export interface SyncConfig {
  pairCode: string;
  role: 'owner' | 'partner' | '';
  partnerSlot: 0 | 1;
  enabled: boolean;
  lastSyncedAt: string;
}

export type NeverCategoryId =
  | 'locuri'
  | 'pozitii'
  | 'roleplay'
  | 'dirty-talk'
  | 'jucarii'
  | 'indraznete'
  | 'trecut-fantezii';

export type NeverAnswer = 'facut' | 'nu' | 'vreau' | 'prefer_nu';

export interface NeverStatement {
  id: string;
  category: NeverCategoryId;
  intensity: IntensityLevel;
  text: string;
  isCustom?: boolean;
  isAI?: boolean;
}

export interface NeverHaveIEverState {
  customStatements: NeverStatement[];
  dismissedIds: string[];
  p1Answers: Record<string, NeverAnswer>;
  p2Answers: Record<string, NeverAnswer>;
}

export type BodySilhouette = 'female' | 'male';

export type BodyZoneRating = 'ador' | 'place' | 'neutru' | 'evit';

export interface BodyZoneMarking {
  rating: BodyZoneRating;
  touches: string[];
  note: string;
}

export interface BodyMapHistoryEntry {
  id: string;
  timestamp: string;
  summary: string;
}

export interface PartnerBodyMap {
  silhouette: BodySilhouette;
  completed: boolean;
  updatedAt: string;
  zones: Record<string, BodyZoneMarking>;
  history: BodyMapHistoryEntry[];
}

export interface BodyMapState {
  p1: PartnerBodyMap;
  p2: PartnerBodyMap;
}

export type BoardTileKind =
  | 'start'
  | 'question'
  | 'challenge'
  | 'kamasutra'
  | 'massage'
  | 'roleplay'
  | 'never'
  | 'bonus'
  | 'finale';

export interface BoardCardData {
  tileIndex: number;
  level: 1 | 2 | 3;
  kind: BoardTileKind;
  title: string;
  prompt: string;
  questionCategory?: string;
  questionOptions?: string[];
  followUpId?: string;
  followUpTitle?: string;
  followUpAction?: string;
  durationSeconds?: number;
  kamasutraPoseId?: string;
  intensity: IntensityLevel;
}

export interface BoardGameState {
  phase: 'title' | 'playing' | 'finished';
  boardLength: 24 | 36;
  positions: [number, number];
  scores: [number, number];
  turnIndex: 0 | 1;
  lastRoll: number | null;
  turnsPlayed: number;
  questionsAnswered: number;
  stage: 'idle' | 'question' | 'followup' | 'action' | 'finale';
  selectedAnswer: string;
  customAnswerNote: string;
  activeCard: BoardCardData | null;
  usedPromptIds: string[];
  visitedTileKinds?: BoardTileKind[];
  updatedAtMs: number;
}

export interface PushSubscriptionData {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
  updatedAtMs?: number;
}

export interface AppState {
  partners: [PartnerProfile, PartnerProfile];
  activePartnerIndex: 0 | 1;
  currentTurnCount: number;
  sessionsCount: number;
  lastSessionDate: string;
  dailyChallengeId: string;
  dailyChallengeDate: string;
  dailyChallengeStatus: 'pending' | 'accepted' | 'later';
  dismissedIds: string[];
  laterIds: string[];
  favoriteIds: string[];
  customAIChallenges: Challenge[];
  history: HistoryEntry[];
  journal: JournalEntry[];
  fantasyVotes: {
    p1: Record<string, FantasyChoice>;
    p2: Record<string, FantasyChoice>;
  };
  savedCombos: FantasyCombo[];
  settings: AppSettings;
  // Etapa 1 & Etapa 2 extensions
  distanceMode: boolean;
  secretChallenges: SecretChallenge[];
  eveningCountdown: EveningCountdown;
  coupons: CoupleCoupon[];
  rewards: RewardState;
  savedStories: EroticStory[];
  bucketList: BucketListItem[];
  wishlist: WishlistItem[];
  customTracks: CustomPlaylistTrack[];
  // Etapa 3 & Etapa 4 extensions
  quiz: QuizState;
  afterCheckIns: AfterCheckIn[];
  smartRecommendations: SmartRecommendation[];
  calendarEvents: CalendarEveningEvent[];
  specialDates: SpecialDatesConfig;
  sync: SyncConfig;
  // Noi Doi — extensii noi
  neverHaveIEver: NeverHaveIEverState;
  bodyMap: BodyMapState;
  boardGame: BoardGameState;
  pushSubs?: {
    p1?: PushSubscriptionData;
    p2?: PushSubscriptionData;
    p1Extra?: PushSubscriptionData;
    p2Extra?: PushSubscriptionData;
  };
  slotDevices?: {
    p1?: string;
    p2?: string;
  };
}

export type NavTab =
  | 'acasa'
  | 'joaca'
  | 'fantezii'
  | 'maimult'
  | 'jurnal'
  | 'setari';

