import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/useQueries";
import { useSubmitQuiz } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, RotateCcw, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const QUESTIONS = [
  {
    id: "mood",
    question: "What mood do you want your fragrance to embody?",
    options: [
      { value: "mysterious", label: "Mysterious & Sensual" },
      { value: "fresh", label: "Fresh & Vibrant" },
      { value: "romantic", label: "Romantic & Floral" },
      { value: "powerful", label: "Bold & Powerful" },
    ],
  },
  {
    id: "occasion",
    question: "When will you wear this fragrance most?",
    options: [
      { value: "everyday", label: "Everyday Wear" },
      { value: "evening", label: "Evening & Occasions" },
      { value: "office", label: "Professional Setting" },
      { value: "date", label: "Romantic Evenings" },
    ],
  },
  {
    id: "family",
    question: "Which scent family resonates with you?",
    options: [
      { value: "oud", label: "Oud & Oriental" },
      { value: "floral", label: "Floral & Fruity" },
      { value: "musk", label: "Musk & Woody" },
      { value: "citrus", label: "Citrus & Fresh" },
    ],
  },
  {
    id: "intensity",
    question: "What's your preferred scent intensity?",
    options: [
      { value: "light", label: "Light & Subtle" },
      { value: "moderate", label: "Balanced & Versatile" },
      { value: "strong", label: "Rich & Intense" },
      { value: "extreme", label: "Long-lasting & Powerful" },
    ],
  },
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);
  const [recommendedIds, setRecommendedIds] = useState<bigint[]>([]);
  const { data: products = [] } = useProducts();
  const submitQuiz = useSubmitQuiz();

  const current = QUESTIONS[step];
  const progress = (step / QUESTIONS.length) * 100;

  const handleAnswer = async (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // Simple recommendation logic based on family answer
      const familyAnswer = newAnswers.family ?? "oud";
      const familyMap: Record<string, string> = {
        oud: "Oud",
        floral: "Floral",
        musk: "Musk",
        citrus: "Citrus",
      };
      const targetFamily = familyMap[familyAnswer] ?? "Oud";
      const recommended = products
        .filter(
          (p) => p.fragranceFamily.toLowerCase() === targetFamily.toLowerCase(),
        )
        .slice(0, 3)
        .map((p) => p.id);
      setRecommendedIds(recommended);

      await submitQuiz.mutateAsync({
        answers: Object.entries(newAnswers).map(([qId, ans]) => ({
          questionId: qId,
          answer: ans,
        })),
        recommendedProductIds: recommended,
      });
      setCompleted(true);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setCompleted(false);
    setRecommendedIds([]);
  };

  const recommendedProducts = products.filter((p) =>
    recommendedIds.includes(p.id),
  );

  return (
    <div className="pt-20 min-h-screen bg-background" data-ocid="quiz.page">
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-5">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
            AI Fragrance Match
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-foreground mb-3">
            Find Your Signature Scent
          </h1>
          <p className="text-muted-foreground">
            Answer 4 questions and discover the RUTBA fragrance made for you
          </p>
        </motion.div>

        {!completed ? (
          <>
            {/* Progress */}
            <div className="w-full h-1 bg-muted rounded-full mb-10 overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                data-ocid="quiz.question_panel"
              >
                <p className="text-xs text-muted-foreground mb-3">
                  Question {step + 1} of {QUESTIONS.length}
                </p>
                <h2 className="font-display text-xl md:text-2xl text-foreground mb-8">
                  {current.question}
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {current.options.map((opt) => (
                    <motion.button
                      key={opt.value}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(current.id, opt.value)}
                      className="p-5 rounded-xl border border-border bg-card text-left hover:border-primary/50 hover:bg-primary/5 transition-smooth group"
                      data-ocid={`quiz.option_${opt.value}`}
                    >
                      <p className="font-medium text-foreground group-hover:text-primary transition-smooth">
                        {opt.label}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="mt-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth"
                data-ocid="quiz.back_button"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
            data-ocid="quiz.results_panel"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-5">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-display text-2xl text-foreground mb-3">
              Your Perfect Matches
            </h2>
            <p className="text-muted-foreground mb-10">
              Based on your profile, we recommend these signature fragrances
            </p>

            {recommendedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left mb-10">
                {recommendedProducts.map((product, i) => (
                  <ProductCard
                    key={product.id.toString()}
                    product={product}
                    index={i}
                  />
                ))}
              </div>
            ) : (
              <div className="mb-10">
                <p className="text-muted-foreground">
                  Browse our full collection for your perfect scent
                </p>
                <Link to="/shop" className="mt-4 inline-block">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2">
                    Browse Collection <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            )}

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth"
                data-ocid="quiz.retake_button"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              <Link to="/shop" data-ocid="quiz.shop_all_button">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2">
                  Shop All <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
