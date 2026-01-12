import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

// Types intégrés
export interface BibleBook {
  id: string;
  name: string;
  testament: 'OLD' | 'NEW';
  chapters: number;
}

export interface BibleChapter {
  id: string;
  bookId: string;
  number: number;
  verses: BibleVerse[];
}

export interface BibleVerse {
  id: string;
  bookId: string;
  chapterId: string;
  number: number;
  text: string;
}

export interface BibleSearchResult {
  total: number;
  verses: BibleVerse[];
}

// Utilitaire simple pour deviner un bookId à partir d'une référence texte
function bookIdFromReference(ref: string): string {
  if (!ref) return '';
  // Si la ref est déjà de type GEN.1.1
  if (ref.includes('.')) {
    return ref.split('.')[0];
  }
  return '';
}

@Injectable()
export class BibleApiService {
  // API.Bible configuration (Darby FR) lue depuis les variables d'environnement
  private readonly apiUrl = process.env.BIBLE_API_BASE_URL || 'https://api.scripture.api.bible/v1';
  private readonly apiKey = process.env.BIBLE_API_KEY || '';
  private readonly bibleId = process.env.BIBLE_API_BIBLE_ID || '';

  constructor(
    private readonly httpService: HttpService,
  ) {}

  private async request<T>(endpoint: string, params: Record<string, any> = {}): Promise<T> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(`${this.apiUrl}/${endpoint}`, {
          headers: {
            'api-key': this.apiKey,
          },
          params,
        }),
      );
      return data;
    } catch (error) {
      throw new HttpException(
        'Erreur lors de la récupération des données bibliques',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getBooks(): Promise<BibleBook[]> {
    // On garde la liste statique en français, qui est déjà adaptée à ton modèle interne
    return [
      // Ancien Testament
      { id: 'GEN', name: 'Genèse', testament: 'OLD', chapters: 50 },
      { id: 'EXO', name: 'Exode', testament: 'OLD', chapters: 40 },
      { id: 'LEV', name: 'Lévitique', testament: 'OLD', chapters: 27 },
      { id: 'NUM', name: 'Nombres', testament: 'OLD', chapters: 36 },
      { id: 'DEU', name: 'Deutéronome', testament: 'OLD', chapters: 34 },
      { id: 'JOS', name: 'Josué', testament: 'OLD', chapters: 24 },
      { id: 'JDG', name: 'Juges', testament: 'OLD', chapters: 21 },
      { id: 'RUT', name: 'Ruth', testament: 'OLD', chapters: 4 },
      { id: '1SA', name: '1 Samuel', testament: 'OLD', chapters: 31 },
      { id: '2SA', name: '2 Samuel', testament: 'OLD', chapters: 24 },
      { id: '1KI', name: '1 Rois', testament: 'OLD', chapters: 22 },
      { id: '2KI', name: '2 Rois', testament: 'OLD', chapters: 25 },
      { id: '1CH', name: '1 Chroniques', testament: 'OLD', chapters: 29 },
      { id: '2CH', name: '2 Chroniques', testament: 'OLD', chapters: 36 },
      { id: 'EZR', name: 'Esdras', testament: 'OLD', chapters: 10 },
      { id: 'NEH', name: 'Néhémie', testament: 'OLD', chapters: 13 },
      { id: 'EST', name: 'Esther', testament: 'OLD', chapters: 10 },
      { id: 'JOB', name: 'Job', testament: 'OLD', chapters: 42 },
      { id: 'PSA', name: 'Psaumes', testament: 'OLD', chapters: 150 },
      { id: 'PRO', name: 'Proverbes', testament: 'OLD', chapters: 31 },
      { id: 'ECC', name: 'Ecclésiaste', testament: 'OLD', chapters: 12 },
      { id: 'SNG', name: 'Cantique des Cantiques', testament: 'OLD', chapters: 8 },
      { id: 'ISA', name: 'Ésaïe', testament: 'OLD', chapters: 66 },
      { id: 'JER', name: 'Jérémie', testament: 'OLD', chapters: 52 },
      { id: 'LAM', name: 'Lamentations', testament: 'OLD', chapters: 5 },
      { id: 'EZK', name: 'Ézéchiel', testament: 'OLD', chapters: 48 },
      { id: 'DAN', name: 'Daniel', testament: 'OLD', chapters: 12 },
      { id: 'HOS', name: 'Osée', testament: 'OLD', chapters: 14 },
      { id: 'JOL', name: 'Joël', testament: 'OLD', chapters: 3 },
      { id: 'AMO', name: 'Amos', testament: 'OLD', chapters: 9 },
      { id: 'OBA', name: 'Abdias', testament: 'OLD', chapters: 1 },
      { id: 'JON', name: 'Jonas', testament: 'OLD', chapters: 4 },
      { id: 'MIC', name: 'Michée', testament: 'OLD', chapters: 7 },
      { id: 'NAM', name: 'Nahum', testament: 'OLD', chapters: 3 },
      { id: 'HAB', name: 'Habacuc', testament: 'OLD', chapters: 3 },
      { id: 'ZEP', name: 'Sophonie', testament: 'OLD', chapters: 3 },
      { id: 'HAG', name: 'Aggée', testament: 'OLD', chapters: 2 },
      { id: 'ZEC', name: 'Zacharie', testament: 'OLD', chapters: 14 },
      { id: 'MAL', name: 'Malachie', testament: 'OLD', chapters: 4 },

      // Nouveau Testament
      { id: 'MAT', name: 'Matthieu', testament: 'NEW', chapters: 28 },
      { id: 'MRK', name: 'Marc', testament: 'NEW', chapters: 16 },
      { id: 'LUK', name: 'Luc', testament: 'NEW', chapters: 24 },
      { id: 'JHN', name: 'Jean', testament: 'NEW', chapters: 21 },
      { id: 'ACT', name: 'Actes', testament: 'NEW', chapters: 28 },
      { id: 'ROM', name: 'Romains', testament: 'NEW', chapters: 16 },
      { id: '1CO', name: '1 Corinthiens', testament: 'NEW', chapters: 16 },
      { id: '2CO', name: '2 Corinthiens', testament: 'NEW', chapters: 13 },
      { id: 'GAL', name: 'Galates', testament: 'NEW', chapters: 6 },
      { id: 'EPH', name: 'Éphésiens', testament: 'NEW', chapters: 6 },
      { id: 'PHP', name: 'Philippiens', testament: 'NEW', chapters: 4 },
      { id: 'COL', name: 'Colossiens', testament: 'NEW', chapters: 4 },
      { id: '1TH', name: '1 Thessaloniciens', testament: 'NEW', chapters: 5 },
      { id: '2TH', name: '2 Thessaloniciens', testament: 'NEW', chapters: 3 },
      { id: '1TI', name: '1 Timothée', testament: 'NEW', chapters: 6 },
      { id: '2TI', name: '2 Timothée', testament: 'NEW', chapters: 4 },
      { id: 'TIT', name: 'Tite', testament: 'NEW', chapters: 3 },
      { id: 'PHM', name: 'Philémon', testament: 'NEW', chapters: 1 },
      { id: 'HEB', name: 'Hébreux', testament: 'NEW', chapters: 13 },
      { id: 'JAS', name: 'Jacques', testament: 'NEW', chapters: 5 },
      { id: '1PE', name: '1 Pierre', testament: 'NEW', chapters: 5 },
      { id: '2PE', name: '2 Pierre', testament: 'NEW', chapters: 3 },
      { id: '1JN', name: '1 Jean', testament: 'NEW', chapters: 5 },
      { id: '2JN', name: '2 Jean', testament: 'NEW', chapters: 1 },
      { id: '3JN', name: '3 Jean', testament: 'NEW', chapters: 1 },
      { id: 'JUD', name: 'Jude', testament: 'NEW', chapters: 1 },
      { id: 'REV', name: 'Apocalypse', testament: 'NEW', chapters: 22 },
    ];
  }

  async getChapter(bookId: string, chapterNumber: number): Promise<BibleChapter> {
    // On continue à utiliser le format interne {BOOK}.{CHAPTER} comme ID
    const chapterId = `${bookId}.${chapterNumber}`;

    // API.Bible: /bibles/{bibleId}/chapters/{chapterId}
    const response = await this.request<any>(
      `bibles/${this.bibleId}/chapters/${chapterId}`,
      {
        'content-type': 'text',
        'include-notes': false,
        'include-titles': false,
        'include-verse-numbers': true,
      },
    );

    const raw = response.data || response;
    const content: string = raw.content || raw.text || '';

    const verses = content
      .split('\n')
      .filter((line: string) => line.trim())
      .map((verse: string, index: number) => ({
        id: `${bookId}.${chapterNumber}.${index + 1}`,
        bookId,
        chapterId,
        number: index + 1,
        text: verse.trim(),
      }));

    return {
      id: chapterId,
      bookId,
      number: chapterNumber,
      verses,
    };
  }

  async getVerse(verseId: string): Promise<BibleVerse> {
    const [bookId, chapter, verse] = verseId.split('.');

    // API.Bible: /bibles/{bibleId}/verses/{verseId}
    const response = await this.request<any>(
      `bibles/${this.bibleId}/verses/${bookId}.${chapter}.${verse}`,
      {
        'content-type': 'text',
        'include-notes': false,
        'include-titles': false,
      },
    );

    const raw = response.data || response;

    return {
      id: verseId,
      bookId,
      chapterId: `${bookId}.${chapter}`,
      number: parseInt(verse, 10),
      text: (raw.content || raw.text || '').toString().trim(),
    };
  }

  async searchVerses(query: string): Promise<BibleSearchResult> {
    // API.Bible: /bibles/{bibleId}/search
    const response = await this.request<any>(
      `bibles/${this.bibleId}/search`,
      {
        query,
        limit: 100,
      },
    );

    const raw = response.data || response;

    const verses = (raw.verses || raw.data || []).map((result: any) => {
      // On essaie de reconstruire un id lisible type BOOK.CHAPTER.VERSE si possible
      const ref: string = result.reference || result.id || '';
      // Références possibles : GEN.1.1 ou "Jean 3:16" -> on reste défensif
      let bookId = bookIdFromReference(ref);
      let chapterId = '';
      let number = 0;

      // Cas type "GEN.1.1"
      if (ref.includes('.')) {
        const parts = ref.split('.');
        if (parts.length >= 3) {
          bookId = parts[0];
          const chapter = parts[1];
          const verseNum = parts[2];
          chapterId = `${bookId}.${chapter}`;
          number = parseInt(verseNum, 10);
        }
      }

      return {
        id: ref || `${bookId}.${chapterId}.${number}`,
        bookId,
        chapterId,
        number,
        text: result.text || result.content || '',
      } as BibleVerse;
    });

    return {
      total: raw.total || verses.length,
      verses,
    };
  }

  async getVerseOfTheDay(): Promise<BibleVerse> {
    // Liste de versets populaires pour le verset du jour
    // Utilisation du jour de l'année (1-365/366) comme index
    const popularVerses = [
      'JHN.3.16',   // Car Dieu a tant aimé le monde...
      'JER.29.11',  // Car je connais les projets que j'ai formés...
      'PHI.4.13',   // Je puis tout par celui qui me fortifie
      'PRO.3.5',    // Confie-toi en l'Éternel de tout ton cœur
      'ISA.40.31',  // Mais ceux qui se confient en l'Éternel...
      'ROM.8.28',   // Nous savons, du reste, que toutes choses...
      'MAT.11.28',  // Venez à moi, vous tous qui êtes fatigués...
      'PSA.23.1',   // L'Éternel est mon berger
      'PSA.46.1',   // Dieu est pour nous un refuge et un appui
      'JOS.1.9',    // Ne t'ai-je pas donné cet ordre: Fortifie-toi...
      '2CO.5.17',   // Si quelqu'un est en Christ, il est une nouvelle créature
      '1CO.13.4',   // La charité est patiente, elle est pleine de bonté
      'EPH.2.8',    // Car c'est par la grâce que vous êtes sauvés
      'ROM.12.2',   // Ne vous conformez pas au siècle présent
      'MAT.6.33',   // Cherchez premièrement le royaume et la justice de Dieu
      'GAL.2.20',   // J'ai été crucifié avec Christ
      'PSA.119.105', // Ta parole est une lampe à mes pieds
      'HEB.11.1',   // Or la foi est une ferme assurance
      'JAS.1.2',    // Mes frères, regardez comme un sujet de joie
      '1PE.5.7',    // Déchargez-vous sur lui de tous vos soucis
    ];

    // Calculer le jour de l'année (1-365/366)
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    // Utiliser le jour de l'année comme index (modulo pour rester dans la liste)
    const verseIndex = dayOfYear % popularVerses.length;
    const verseId = popularVerses[verseIndex];

    // Récupérer le verset via l'API
    const [bookId, chapter, verse] = verseId.split('.');
    
    const response = await this.request<any>(
      `bibles/${this.bibleId}/verses/${bookId}.${chapter}.${verse}`,
      {
        'content-type': 'text',
        'include-notes': false,
        'include-titles': false,
      },
    );

    const raw = response.data || response;

    return {
      id: verseId,
      bookId,
      chapterId: `${bookId}.${chapter}`,
      number: parseInt(verse, 10),
      text: (raw.content || raw.text || '').toString().trim(),
    };
  }
}