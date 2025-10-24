import React, { useState, useCallback } from 'react';
import { 
  conversations as initialConversations, 
  listeningPractices as initialListeningPractices, 
  phrases as initialPhrases, 
  vocabulary as initialVocabulary 
} from './data/content';
import Conversations from './components/Conversations';
import Listening from './components/Listening';
import Phrases from './components/Phrases';
import Vocabulary from './components/Vocabulary';
import { SpeakerWaveIcon, BookOpenIcon, ChatBubbleLeftRightIcon, AcademicCapIcon } from '@heroicons/react/24/outline';
import type { Conversation, ListeningPractice, PhraseGroup, VocabularyWord } from './types';

type Section = 'conversations' | 'listening' | 'phrases' | 'vocabulary';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('conversations');
  const [conversationList, setConversationList] = useState<Conversation[]>(initialConversations);
  const [listeningPracticeList, setListeningPracticeList] = useState<ListeningPractice[]>(initialListeningPractices);
  const [phraseGroupList, setPhraseGroupList] = useState<PhraseGroup[]>(initialPhrases);
  const [vocabularyList, setVocabularyList] = useState<VocabularyWord[]>(initialVocabulary);

  const handleAddConversations = useCallback((newConvos: Omit<Conversation, 'id'>[]) => {
    setConversationList(prevList => {
      const maxId = prevList.reduce((max, conv) => Math.max(max, conv.id), 0);
      const conversationsWithIds: Conversation[] = newConvos.map((conv, index) => ({
        ...conv,
        id: maxId + 1 + index,
      }));
      return [...prevList, ...conversationsWithIds];
    });
  }, []);

  const handleAddListeningPractices = useCallback((newPractices: Omit<ListeningPractice, 'id'>[]) => {
    setListeningPracticeList(prevList => {
      const maxId = prevList.reduce((max, practice) => Math.max(max, practice.id), 0);
      const practicesWithIds: ListeningPractice[] = newPractices.map((practice, index) => ({
        ...practice,
        id: maxId + 1 + index,
      }));
      return [...prevList, ...practicesWithIds];
    });
  }, []);
  
  const handleAddPhraseGroups = useCallback((newGroups: Omit<PhraseGroup, 'id'>[]) => {
    setPhraseGroupList(prevList => {
      const maxId = prevList.reduce((max, group) => Math.max(max, group.id), 0);
      const groupsWithIds: PhraseGroup[] = newGroups.map((group, index) => ({
        ...group,
        id: maxId + 1 + index,
      }));
      return [...prevList, ...groupsWithIds];
    });
  }, []);

  const handleAddVocabulary = useCallback((newWords: Omit<VocabularyWord, 'id'>[]) => {
    setVocabularyList(prevList => {
      const maxId = prevList.reduce((max, word) => Math.max(max, word.id), 0);
      const wordsWithIds: VocabularyWord[] = newWords.map((word, index) => ({
        ...word,
        id: maxId + 1 + index,
      }));
      return [...prevList, ...wordsWithIds];
    });
  }, []);


  const renderSection = useCallback(() => {
    switch (activeSection) {
      case 'conversations':
        return <Conversations conversations={conversationList} onAddConversations={handleAddConversations} />;
      case 'listening':
        return <Listening practices={listeningPracticeList} onAddPractices={handleAddListeningPractices} />;
      case 'phrases':
        return <Phrases phraseGroups={phraseGroupList} onAddPhraseGroups={handleAddPhraseGroups} />;
      case 'vocabulary':
        return <Vocabulary vocabularyList={vocabularyList} onAddVocabulary={handleAddVocabulary} />;
      default:
        return <Conversations conversations={conversationList} onAddConversations={handleAddConversations} />;
    }
  }, [activeSection, conversationList, handleAddConversations, listeningPracticeList, handleAddListeningPractices, phraseGroupList, handleAddPhraseGroups, vocabularyList, handleAddVocabulary]);

  const NavButton = ({ section, label, Icon }: { section: Section, label: string, Icon: React.ElementType }) => (
    <button
      onClick={() => setActiveSection(section)}
      className={`flex-1 sm:flex-none sm:w-auto flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out ${
        activeSection === section
          ? 'bg-sky-600 text-white shadow-lg'
          : 'bg-white dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
      }`}
    >
      <Icon className="h-5 w-5" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen font-sans">
      <header className="bg-white dark:bg-slate-900/70 backdrop-blur-lg shadow-md sticky top-0 z-10 p-4">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-bold text-sky-600 dark:text-sky-400">
            English Listening Practice
          </h1>
          <nav className="w-full sm:w-auto flex justify-around sm:justify-start space-x-2 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-lg">
            <NavButton section="conversations" label="Conversations" Icon={ChatBubbleLeftRightIcon} />
            <NavButton section="listening" label="Listening" Icon={BookOpenIcon} />
            <NavButton section="phrases" label="Phrases" Icon={SpeakerWaveIcon} />
            <NavButton section="vocabulary" label="Vocabulary" Icon={AcademicCapIcon} />
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 md:p-8">
        {renderSection()}
      </main>
    </div>
  );
};

export default App;