import express, { Request, Response } from 'express';
import { prisma } from './lib/prisma';

const app = express();
const port = 8000;
const databaseUrl = process.env.DATABASE_URL ?? 'not-set';

app.use(express.json());

const handleRootRequest = async (_req: Request, res: Response) => {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5
  });

  return res.json({
    message: 'Vibe Coding template app is running.',
    databaseUrlConfigured: databaseUrl !== 'not-set',
    recentMessages: messages
  });
};

const handleHealthRequest = (_req: Request, res: Response) => {
  return res.status(200).send('ok');
};

const handleCreateMessage = async (req: Request, res: Response) => {
  const { content } = req.body as { content?: string };

  if (!content?.trim()) {
    return res.status(400).json({ error: 'content is required' });
  }

  const createdMessage = await prisma.message.create({
    data: { content: content.trim() }
  });

  return res.status(201).json(createdMessage);
};

app.get('/', handleRootRequest);
app.get('/health', handleHealthRequest);
app.post('/messages', handleCreateMessage);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`DATABASE_URL configured: ${databaseUrl !== 'not-set'}`);
});
