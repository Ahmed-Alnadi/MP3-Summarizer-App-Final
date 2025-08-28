
import React, { useState, useCallback } from 'react';
import { transcribeAudio, summarizeText } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { LogoIcon, SparklesIcon, AlertIcon } from './components/Icons';
import type { Status } from './types';

const App: React.FC = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcript, setTranscript] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File | null) => {
    if (file) {
      setAudioFile(file);
      setStatus('idle');
      setError(null);
      setTranscript('');
      setSummary('');
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!audioFile) {
      setError('Please select an audio file first.');
      return;
    }

    if (!process.env.API_KEY) {
        setError("API key is not configured. Please set the API_KEY environment variable.");
        setStatus('error');
        return;
    }

    setStatus('transcribing');
    setError(null);
    setTranscript('');
    setSummary('');

    try {
      const transcriptResult = await transcribeAudio(audioFile);
      setTranscript(transcriptResult);

      setStatus('summarizing');
      const summaryResult = await summarizeText(transcriptResult);
      setSummary(summaryResult);
      setStatus('success');
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Operation failed: ${errorMessage}`);
      setStatus('error');
    }
  }, [audioFile]);

  const renderContent = () => {
    switch (status) {
      case 'transcribing':
        return <Loader text="Transcribing audio... this may take a moment." />;
      case 'summarizing':
        return <Loader text="Generating summary..." />;
      case 'success':
        return <ResultDisplay transcript={transcript} summary={summary} />;
      case 'error':
        return (
          <div className="flex flex-col items-center justify-center text-center p-6 bg-red-900/20 border border-red-500 rounded-lg">
            <AlertIcon className="w-12 h-12 text-red-400 mb-4" />
            <h3 className="text-xl font-semibold text-red-300">An Error Occurred</h3>
            <p className="mt-2 text-red-200">{error}</p>
          </div>
        );
      case 'idle':
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col sm:flex-row items-center justify-between pb-8 border-b-2 border-slate-700">
          <div className="flex items-center gap-3">
            <LogoIcon className="w-12 h-12 text-brand-primary" />
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              AI Audio Summarizer
            </h1>
          </div>
          <p className="text-slate-400 mt-2 sm:mt-0">Powered by Gemini</p>
        </header>

        <main className="mt-8">
          <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700">
            <h2 className="text-2xl font-semibold text-white mb-2">Get Started</h2>
            <p className="text-slate-400 mb-6">
              Upload your MP3 file, and our AI will transcribe and summarize it for you.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <FileUpload onFileChange={handleFileChange} />
              <div className="flex flex-col justify-center h-full">
                <button
                  onClick={handleGenerate}
                  disabled={!audioFile || status === 'transcribing' || status === 'summarizing'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 text-lg font-semibold text-white bg-brand-primary rounded-lg shadow-md hover:bg-cyan-500 transition-all duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400"
                >
                  <SparklesIcon className="w-6 h-6" />
                  <span>Generate Summary</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
