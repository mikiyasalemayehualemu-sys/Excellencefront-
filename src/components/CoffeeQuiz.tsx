import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Coffee, Check } from 'lucide-react';

interface CoffeeQuizProps {
    isOpen: boolean;
    onClose: () => void;
    onShop: (item: string) => void;
}

const QUESTIONS = [
    {
        id: 1,
        question: "What's your preferred flavor profile?",
        options: [
            { label: "Bright & Fruity", value: "fruity", icon: "🍋" },
            { label: "Rich & Chocolatey", value: "chocolate", icon: "🍫" },
            { label: "Balanced & Smooth", value: "balanced", icon: "⚖️" }
        ]
    },
    {
        id: 2,
        question: "How do you usually brew?",
        options: [
            { label: "Pour Over / Drip", value: "filter", icon: "💧" },
            { label: "Espresso / Moka", value: "espresso", icon: "☕" },
            { label: "French Press", value: "press", icon: "🏺" }
        ]
    },
    {
        id: 3,
        question: "When do you drink coffee?",
        options: [
            { label: "Morning Kick", value: "strong", icon: "☀️" },
            { label: "All Day Sipping", value: "mild", icon: "🌅" },
            { label: "After Dinner", value: "decaf", icon: "🌙" }
        ]
    }
];

const RECOMMENDATIONS = {
    fruity: {
        name: "Sidama Natural",
        desc: "A vibrant roast with notes of blueberry and jasmine. Perfect for filter brewing.",
        intensity: "Light-Medium"
    },
    chocolate: {
        name: "Harar Bold",
        desc: "Deep, intense flavors of dark chocolate and dried fruits. Ideal for espresso.",
        intensity: "Dark"
    },
    balanced: {
        name: "Yirgacheffe Wash",
        desc: "Clean, floral, and perfectly balanced. A crowd pleaser for any brew method.",
        intensity: "Medium"
    },
    default: {
        name: "House Blend",
        desc: "Our signature blend combining the best of brightness and body.",
        intensity: "Medium-Dark"
    }
};

const CoffeeQuiz = ({ isOpen, onClose, onShop }: CoffeeQuizProps) => {
    const [step, setStep] = useState(0); // 0 = Intro, 1-3 = Questions, 4 = Result
    const [answers, setAnswers] = useState<string[]>([]);

    const handleAnswer = (value: string) => {
        const newAnswers = [...answers, value];
        setAnswers(newAnswers);

        if (step < QUESTIONS.length) {
            setStep(step + 1);
        } else {
            // Calculate result logic
            setStep(4);
        }
    };

    const getResult = () => {
        // Simple logic: weighted by first answer (profile)
        if (answers[0] === 'fruity') return RECOMMENDATIONS.fruity;
        if (answers[0] === 'chocolate') return RECOMMENDATIONS.chocolate;
        if (answers[0] === 'balanced') return RECOMMENDATIONS.balanced;
        return RECOMMENDATIONS.default;
    };

    const resetQuiz = () => {
        setStep(0);
        setAnswers([]);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-lg bg-cream-light dark:bg-coffee-900 rounded-[2rem] shadow-2xl border border-coffee-200/50 dark:border-coffee-700 overflow-hidden"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full hover:bg-coffee-100 dark:hover:bg-coffee-800 transition-colors z-10 text-coffee-800 dark:text-cream-light"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="p-8 md:p-10 min-h-[400px] flex flex-col justify-center">

                            {/* STEP 0: INTRO */}
                            {step === 0 && (
                                <div className="text-center space-y-6">
                                    <div className="w-20 h-20 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-4">
                                        <Coffee className="w-10 h-10 text-accent" />
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900 dark:text-cream-light">
                                        Find Your Roast
                                    </h2>
                                    <p className="text-coffee-600 dark:text-cream-dark/80 text-lg">
                                        Answer 3 simple questions to discover your perfect Ethiopian coffee match.
                                    </p>
                                    <button
                                        onClick={() => setStep(1)}
                                        className="mt-4 px-8 py-3 bg-accent hover:bg-accent-dark text-white rounded-full font-bold transition-all hover:scale-105 shadow-lg"
                                    >
                                        Start Quiz
                                    </button>
                                </div>
                            )}

                            {/* STEPS 1-3: QUESTIONS */}
                            {step > 0 && step <= QUESTIONS.length && (
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center text-sm font-bold text-accent tracking-widest uppercase">
                                        <span>Question {step} of 3</span>
                                        <span className="text-coffee-300 dark:text-coffee-700">{step}/3</span>
                                    </div>

                                    <h3 className="text-2xl font-serif font-bold text-coffee-900 dark:text-cream-light">
                                        {QUESTIONS[step - 1].question}
                                    </h3>

                                    <div className="grid gap-4">
                                        {QUESTIONS[step - 1].options.map((option) => (
                                            <button
                                                key={option.value}
                                                onClick={() => handleAnswer(option.value)}
                                                className="flex items-center gap-4 p-4 rounded-xl border border-coffee-200 dark:border-coffee-700 hover:border-accent hover:bg-coffee-50 dark:hover:bg-coffee-800 transition-all text-left group"
                                            >
                                                <span className="text-2xl group-hover:scale-110 transition-transform">{option.icon}</span>
                                                <span className="font-semibold text-coffee-800 dark:text-cream-light text-lg">
                                                    {option.label}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* STEP 4: RESULT */}
                            {step === 4 && (
                                <div className="text-center space-y-6">
                                    <div className="text-sm font-bold text-accent tracking-widest uppercase mb-2">
                                        Your Perfect Match
                                    </div>

                                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 dark:text-cream-light">
                                        {getResult().name}
                                    </h2>

                                    <div className="inline-block px-4 py-1 rounded-full bg-coffee-100 dark:bg-coffee-800 text-coffee-700 dark:text-cream-light text-sm font-medium">
                                        Intensity: {getResult().intensity}
                                    </div>

                                    <p className="text-lg text-coffee-600 dark:text-cream-dark/80 max-w-sm mx-auto">
                                        {getResult().desc}
                                    </p>

                                    <div className="pt-6 flex flex-col gap-3">
                                        <button
                                            onClick={() => onShop(getResult().name)}
                                            className="px-8 py-3 bg-accent hover:bg-accent-dark text-white rounded-full font-bold transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                                        >
                                            <Check className="w-5 h-5" /> Shop This Roast
                                        </button>
                                        <button
                                            onClick={resetQuiz}
                                            className="text-coffee-500 hover:text-coffee-800 dark:text-coffee-400 dark:hover:text-cream-light text-sm font-medium transition-colors"
                                        >
                                            Retake Quiz
                                        </button>
                                    </div>
                                </div>
                            )}

                        </div>

                        {/* Progress Bar */}
                        {step > 0 && step <= 3 && (
                            <div className="absolute bottom-0 left-0 h-1.5 bg-coffee-100 dark:bg-coffee-800 w-full">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(step / 3) * 100}%` }}
                                    className="h-full bg-accent"
                                />
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CoffeeQuiz;
