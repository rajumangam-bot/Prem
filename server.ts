import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface GeneratedQuestionRaw {
  question?: unknown;
  options?: unknown;
  answer?: unknown;
  explanation?: unknown;
  topicTag?: unknown;
}

interface ValidatedQuestion {
  id: string;
  minClass: number;
  maxClass: number;
  subject: 'Math' | 'Science' | 'Social';
  state: string;
  topicTag: string;
  question: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
  source: 'ai';
}

function validateGeneratedQuestions(
  rawList: unknown,
  classGrade: number,
  subject: 'Math' | 'Science' | 'Social',
  state: string
): ValidatedQuestion[] {
  if (!Array.isArray(rawList)) {
    return [];
  }

  const validated: ValidatedQuestion[] = [];
  rawList.forEach((item: GeneratedQuestionRaw, idx: number) => {
    if (!item || typeof item !== 'object') return;
    if (typeof item.question !== 'string' || !item.question.trim()) return;
    if (!Array.isArray(item.options) || item.options.length !== 4) return;
    const cleanOptions = item.options.map((opt) =>
      typeof opt === 'string' ? opt.trim() : ''
    );
    if (cleanOptions.some((opt) => !opt)) return;
    if (
      typeof item.answer !== 'number' ||
      !Number.isInteger(item.answer) ||
      item.answer < 0 ||
      item.answer > 3
    ) {
      return;
    }
    if (typeof item.explanation !== 'string' || !item.explanation.trim()) return;

    const topicTag =
      typeof item.topicTag === 'string' && item.topicTag.trim()
        ? item.topicTag.trim()
        : `${subject} · Class ${classGrade}`;

    validated.push({
      id: `ai-${Date.now()}-${idx}`,
      minClass: classGrade,
      maxClass: classGrade,
      subject,
      state,
      topicTag,
      question: item.question.trim(),
      options: [cleanOptions[0], cleanOptions[1], cleanOptions[2], cleanOptions[3]],
      answer: item.answer,
      explanation: item.explanation.trim(),
      source: 'ai',
    });
  });

  return validated;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/quiz/generate', async (req, res) => {
    try {
      const { state, classGrade, subject, count = 5 } = req.body ?? {};

      const numericClass = Number(classGrade);
      if (!Number.isInteger(numericClass) || numericClass < 1 || numericClass > 9) {
        return res.status(400).json({ error: 'Class must be an integer between 1 and 9.' });
      }

      if (subject !== 'Math' && subject !== 'Science' && subject !== 'Social') {
        return res.status(400).json({ error: 'Subject must be Math, Science, or Social.' });
      }

      const safeState =
        typeof state === 'string' && state.trim() ? state.trim() : 'All India (NCERT)';
      const questionCount = Math.min(Math.max(Number(count) || 5, 3), 8);

      const ai = getGeminiClient();

      const subjectLabel =
        subject === 'Math'
          ? 'Mathematics'
          : subject === 'Science'
          ? numericClass <= 5
            ? 'Environmental Studies (EVS) & General Science'
            : 'Science'
          : 'Social Studies, Indian Geography, Civics & General Knowledge';

      const stateContext =
        safeState.startsWith('All India')
          ? 'Aligned to the national NCERT / CBSE curriculum across India.'
          : `Include 2–3 questions grounded in the geography, heritage, rivers, civics, or SCERT curriculum context of ${safeState}, alongside national Class ${numericClass} ${subjectLabel} concepts.`;

      const prompt = [
        `Create ${questionCount} multiple-choice quiz questions for an Indian school student in Class ${numericClass} studying ${subjectLabel}.`,
        stateContext,
        `Requirements:`,
        `- Age-appropriate vocabulary and difficulty strictly calibrated for Class ${numericClass} in India.`,
        `- Each question must have exactly 4 clear, distinct answer options (do not prefix options with A/B/C/D).`,
        `- Provide the zero-based integer index (0, 1, 2, or 3) of the single correct option.`,
        `- Provide a concise, encouraging 1–2 sentence explanation suitable for a Class ${numericClass} student.`,
        `- Provide a short 2–3 word topicTag (e.g., "Fractions", "Photosynthesis", "State Rivers").`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are an experienced Indian school curriculum educator crafting accurate, engaging NCERT/SCERT-aligned multiple-choice questions for Classes 1 to 9.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: {
                  type: Type.STRING,
                  description: 'The quiz question text.',
                },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Exactly 4 answer choices.',
                },
                answer: {
                  type: Type.INTEGER,
                  description: 'Zero-based index (0 to 3) of the correct option.',
                },
                explanation: {
                  type: Type.STRING,
                  description: 'Concise student-friendly explanation.',
                },
                topicTag: {
                  type: Type.STRING,
                  description: 'Short 2-3 word curriculum topic label.',
                },
              },
              required: ['question', 'options', 'answer', 'explanation', 'topicTag'],
            },
          },
        },
      });

      const rawText = (response.text ?? '[]').trim();
      const parsed = JSON.parse(rawText);
      const questions = validateGeneratedQuestions(parsed, numericClass, subject, safeState);

      if (questions.length === 0) {
        return res.status(502).json({
          error: 'Could not generate valid quiz questions. Please try again or use the Curated Bank.',
        });
      }

      return res.json({ questions });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown server error';
      if (message === 'GEMINI_API_KEY_MISSING') {
        return res.status(503).json({
          error:
            'Gemini API key is not configured in Settings > Secrets. You can still play anytime with the Curated NCERT/SCERT Bank.',
        });
      }
      console.error('Quiz generation error:', err);
      return res.status(500).json({
        error: 'Unable to generate an AI quiz right now. Please try again or switch to the Curated Bank.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VidyaQuest server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
