'use client';

import { useState } from 'react';

export default function LectureNotesPage() {
  const [transcript, setTranscript] = useState('');
  const [subject, setSubject] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!transcript.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert academic note-taker and learning strategist. Analyze and summarize the following lecture transcript.

**Subject Area:** ${subject || 'General'}
**Transcript:**
${transcript}

Generate a comprehensive structured summary:

## Lecture Summary

### Overview
[Brief 2-3 sentence overview of the lecture topic and main theme]

### Key Topics Covered
1. [Topic 1] — [1-2 sentence explanation]
2. [Topic 2] — [1-2 sentence explanation]
[Repeat for all major topics]

### Detailed Notes
[Organized notes covering the main concepts discussed]

### Key Definitions
- **[Term]:** [Definition]
[Repeat for all important terms]

### Important Formulas / Key Equations
[If applicable - list and explain key formulas]
[If not applicable, note N/A]

### Key Takeaways
- [Main point 1]
- [Main point 2]
- [Main point 3]

### Study Questions
1. [Conceptual question about the material]
2. [Application question]
3. [Higher-order thinking question]

### Real-World Applications
[How this material applies in practice]

Format everything in clean, organized markdown.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">📖</div>
          <h1 className="text-4xl font-bold text-green-400 mb-2">Lecture Notes Summarizer</h1>
          <p className="text-gray-400">Extract key points and generate study questions from lecture content</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Subject Area (optional)</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Organic Chemistry, Microeconomics, World History"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/60 focus:border-green-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Lecture Transcript or Notes</label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste your lecture transcript or notes here..."
              rows={10}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/60 focus:border-green-500 transition resize-y"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Summarizing Lecture...' : 'Summarize Lecture'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-green-400 mb-4">Lecture Summary</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
