
import React, { useState, useCallback } from 'react';
import { ModuleId, Question, QuizState, QuestionType } from './types';
import { MODULES } from './constants';
import Layout from './components/Layout';
import ModuleSelector from './components/ModuleSelector';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import { generateQuestions } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<QuizState>({
    currentModule: null,
    mode: QuestionType.MCQ,
    questions: [],
    currentIndex: 0,
    userAnswers: [],
    score: 0,
    isFinished: false,
    isLoading: false
  });

  const handleModuleSelect = async (moduleId: ModuleId, mode: QuestionType = QuestionType.MCQ) => {
    setState(prev => ({ ...prev, isLoading: true, currentModule: moduleId, mode }));
    
    try {
      // Strictly generate 10 questions at a time as per NIELIT requirements
      const questions = await generateQuestions(moduleId, mode, 10);
      setState(prev => ({
        ...prev,
        questions,
        isLoading: false,
        userAnswers: new Array(questions.length).fill(null),
        currentIndex: 0,
        score: 0,
        isFinished: false
      }));
    } catch (error) {
      alert("Failed to generate questions. Gemini is currently busy or the internet is slow. Please try again.");
      setState(prev => ({ ...prev, isLoading: false, currentModule: null }));
    }
  };

  const handleFinish = (score: number, userAnswers: (number | null)[]) => {
    setState(prev => ({
      ...prev,
      score,
      userAnswers,
      isFinished: true
    }));
  };

  const handleRetry = () => {
    if (state.currentModule) {
      handleModuleSelect(state.currentModule, state.mode);
    }
  };

  const handleReset = useCallback(() => {
    setState({
      currentModule: null,
      mode: QuestionType.MCQ,
      questions: [],
      currentIndex: 0,
      userAnswers: [],
      score: 0,
      isFinished: false,
      isLoading: false
    });
  }, []);

  const getModuleTitle = () => {
    return MODULES.find(m => m.id === state.currentModule)?.fullName || "";
  };

  return (
    <Layout onReset={handleReset}>
      {state.isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-8 animate-in fade-in duration-700">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-indigo-600 font-black text-xl">
              ∞
            </div>
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              Creating {state.mode === QuestionType.MCQ ? 'Bilingual MCQs' : 'Match Columns'}...
            </h3>
            <p className="text-slate-500 max-w-xs mx-auto">
              Akhtar's AI is curating 10 high-quality questions based on the R5 syllabus.
            </p>
          </div>
        </div>
      ) : state.isFinished ? (
        <ResultView 
          score={state.score} 
          total={state.questions.length} 
          onRetry={handleRetry}
          onHome={handleReset}
        />
      ) : state.currentModule ? (
        <QuizView 
          questions={state.questions} 
          moduleTitle={getModuleTitle()}
          onFinish={handleFinish}
        />
      ) : (
        <ModuleSelector onSelect={handleModuleSelect} />
      )}
    </Layout>
  );
};

export default App;
