
import React, { useState, useEffect } from 'react';
import { Character } from './types';
import Creator from './components/Creator';
import CharacterSheet from './components/CharacterSheet';
import { Plus, Trash2, Shield, Zap, CircleDashed, User } from 'lucide-react';

const App: React.FC = () => {
    const [view, setView] = useState<'LOGIN' | 'LIST' | 'CREATOR' | 'SHEET'>('LOGIN');
    const [characters, setCharacters] = useState<Character[]>([]);
    const [activeCharId, setActiveCharId] = useState<string | null>(null);

    useEffect(() => {
        const saved = Object.keys(localStorage)
            .filter(k => k.startsWith('hxh_char_'))
            .map(k => JSON.parse(localStorage.getItem(k)!));
        setCharacters(saved);
    }, []);

    // Sound Effect Logic
    useEffect(() => {
        if (view === 'LOGIN' || view === 'LIST') {
            // URL derived from "Jikan Desu HxH" instant
            const audio = new Audio('https://www.myinstants.com/media/sounds/hunter-x-hunter-preview.mp3');
            audio.volume = 1.0;
            audio.play().catch(() => {
                // Silent catch for autoplay policy blocks
            });
        }
    }, [view]);

    const saveCharacter = (char: Character) => {
        localStorage.setItem(`hxh_char_${char.id}`, JSON.stringify(char));
        setCharacters(prev => {
            const idx = prev.findIndex(c => c.id === char.id);
            if (idx >= 0) {
                const newArr = [...prev];
                newArr[idx] = char;
                return newArr;
            }
            return [...prev, char];
        });
    };

    const deleteCharacter = (id: string) => {
        if(confirm("Deseja apagar este registro permanentemente?")) {
            localStorage.removeItem(`hxh_char_${id}`);
            setCharacters(prev => prev.filter(c => c.id !== id));
        }
    };

    const activeChar = characters.find(c => c.id === activeCharId);

    // Filter lists based on level
    const beginners = characters.filter(c => c.level === 0);
    const nenUsers = characters.filter(c => c.level > 0);

    const CharacterCard: React.FC<{ char: Character }> = ({ char }) => (
        <div 
            onClick={() => { setActiveCharId(char.id); setView('SHEET'); }}
            className="bg-gray-900 border border-gray-800 rounded-xl p-3 flex items-center gap-3 relative group cursor-pointer hover:border-gray-600 hover:bg-gray-800 transition-all mb-2"
        >
            <div className="w-10 h-10 rounded bg-black flex items-center justify-center border border-gray-700 overflow-hidden shrink-0">
                {char.imageUrl ? <img src={char.imageUrl} className="w-full h-full object-cover" /> : <User size={16} className="text-gray-600" />}
            </div>
            <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-white text-sm truncate">{char.name}</h3>
                <p className="text-[10px] text-gray-500 uppercase truncate">
                    {char.level === 0 ? char.background : `${char.class} • Lvl ${char.level}`}
                </p>
            </div>
            <button 
                onClick={(e) => { e.stopPropagation(); deleteCharacter(char.id); }}
                className="p-2 text-gray-700 hover:text-red-500 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <Trash2 size={14} />
            </button>
        </div>
    );

    if (view === 'LOGIN') {
        return (
            <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-950 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://i.pinimg.com/originals/2b/86/e6/2b86e680506079632730605937965050.gif')] bg-cover opacity-10" />
                <div className="z-10 text-center p-8 bg-black/50 backdrop-blur-xl border border-gray-800 rounded-2xl max-w-sm w-full mx-4">
                    <Shield size={64} className="mx-auto text-neon-green mb-6 animate-pulse" />
                    <h1 className="text-4xl font-display font-black text-white mb-2 tracking-widest">HXH 5E</h1>
                    <p className="text-xs text-gray-400 uppercase tracking-[0.3em] mb-8">Roleplaying System</p>
                    <button 
                        onClick={() => setView('LIST')}
                        className="w-full py-4 bg-neon-green text-black font-display font-bold rounded-xl hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,255,157,0.4)]"
                    >
                        ACESSAR SISTEMA
                    </button>
                </div>
            </div>
        );
    }

    if (view === 'LIST') {
        return (
            <div className="h-screen flex flex-col bg-gray-950 overflow-hidden">
                {/* Header */}
                <div className="pt-8 pb-4 text-center z-10 bg-gray-950/90 backdrop-blur supports-[backdrop-filter]:bg-gray-950/50">
                    <h1 className="text-3xl font-display font-black text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                        HxH 5e RPG
                    </h1>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.4em] mt-1 font-bold">
                        BANCO DE DADOS
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-8 custom-scrollbar">
                    
                    {/* Level 0 Section */}
                    <div>
                        <div className="flex items-center gap-2 mb-3 px-1">
                            <CircleDashed size={16} className="text-gray-500 animate-spin-slow" />
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                                INICIANTES (NÍVEL 0)
                            </h2>
                        </div>
                        <div className="border-2 border-dashed border-gray-800 rounded-3xl p-4 min-h-[120px] relative transition-colors hover:border-gray-700">
                            {beginners.length === 0 ? (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <p className="text-gray-700 text-xs font-mono">Nenhuma ficha de nível 0 encontrada.</p>
                                </div>
                            ) : (
                                beginners.map(c => <CharacterCard key={c.id} char={c} />)
                            )}
                        </div>
                    </div>

                    {/* Nen Users Section */}
                    <div>
                        <div className="flex items-center gap-2 mb-3 px-1">
                            <Zap size={16} className="text-neon-green" />
                            <h2 className="text-xs font-bold text-neon-green uppercase tracking-widest">
                                USUÁRIOS DE NEN (NÍVEL 1-12)
                            </h2>
                        </div>
                        <div className="border-2 border-dashed border-gray-800 rounded-3xl p-4 min-h-[120px] relative transition-colors hover:border-neon-green/30" style={{ boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
                            {nenUsers.length === 0 ? (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <p className="text-gray-700 text-xs font-mono">Nenhum Hunter registrado.</p>
                                </div>
                            ) : (
                                nenUsers.map(c => <CharacterCard key={c.id} char={c} />)
                            )}
                        </div>
                    </div>

                </div>

                {/* FAB */}
                <div className="fixed bottom-6 w-full flex justify-center px-6 pointer-events-none">
                    <button 
                        onClick={() => setView('CREATOR')}
                        className="pointer-events-auto py-3 px-8 bg-neon-green text-black font-bold font-display rounded-full shadow-[0_0_20px_rgba(0,255,157,0.3)] flex items-center gap-2 hover:scale-105 transition-transform uppercase tracking-wider"
                    >
                        <Plus size={18} strokeWidth={3} /> Nova Ficha
                    </button>
                </div>
            </div>
        );
    }

    if (view === 'CREATOR') {
        return <Creator 
            onComplete={(c) => { saveCharacter(c); setActiveCharId(c.id); setView('SHEET'); }} 
            onCancel={() => setView('LIST')} 
        />;
    }

    if (view === 'SHEET' && activeChar) {
        return <CharacterSheet 
            char={activeChar} 
            onUpdate={saveCharacter}
            onClose={() => setView('LIST')}
        />;
    }

    return null;
};

export default App;
