import { d as createLucideIcon, r as reactExports, a as useProducts, a6 as useSubmitQuiz, j as jsxRuntimeExports, m as motion, a7 as AnimatePresence, L as Link, B as Button } from "./index-eT9rvv6Z.js";
import { P as ProductCard } from "./ProductCard-1Vvi5T3a.js";
import { S as Sparkles } from "./sparkles-h04XywIC.js";
import { C as ChevronLeft } from "./chevron-left-m9BpUyG6.js";
import { A as ArrowRight } from "./arrow-right-CyikXfQM.js";
import "./useWishlist-D1oW4Hqy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
const QUESTIONS = [
  {
    id: "mood",
    question: "What mood do you want your fragrance to embody?",
    options: [
      { value: "mysterious", label: "Mysterious & Sensual" },
      { value: "fresh", label: "Fresh & Vibrant" },
      { value: "romantic", label: "Romantic & Floral" },
      { value: "powerful", label: "Bold & Powerful" }
    ]
  },
  {
    id: "occasion",
    question: "When will you wear this fragrance most?",
    options: [
      { value: "everyday", label: "Everyday Wear" },
      { value: "evening", label: "Evening & Occasions" },
      { value: "office", label: "Professional Setting" },
      { value: "date", label: "Romantic Evenings" }
    ]
  },
  {
    id: "family",
    question: "Which scent family resonates with you?",
    options: [
      { value: "oud", label: "Oud & Oriental" },
      { value: "floral", label: "Floral & Fruity" },
      { value: "musk", label: "Musk & Woody" },
      { value: "citrus", label: "Citrus & Fresh" }
    ]
  },
  {
    id: "intensity",
    question: "What's your preferred scent intensity?",
    options: [
      { value: "light", label: "Light & Subtle" },
      { value: "moderate", label: "Balanced & Versatile" },
      { value: "strong", label: "Rich & Intense" },
      { value: "extreme", label: "Long-lasting & Powerful" }
    ]
  }
];
function Quiz() {
  const [step, setStep] = reactExports.useState(0);
  const [answers, setAnswers] = reactExports.useState({});
  const [completed, setCompleted] = reactExports.useState(false);
  const [recommendedIds, setRecommendedIds] = reactExports.useState([]);
  const { data: products = [] } = useProducts();
  const submitQuiz = useSubmitQuiz();
  const current = QUESTIONS[step];
  const progress = step / QUESTIONS.length * 100;
  const handleAnswer = async (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      const familyAnswer = newAnswers.family ?? "oud";
      const familyMap = {
        oud: "Oud",
        floral: "Floral",
        musk: "Musk",
        citrus: "Citrus"
      };
      const targetFamily = familyMap[familyAnswer] ?? "Oud";
      const recommended = products.filter(
        (p) => p.fragranceFamily.toLowerCase() === targetFamily.toLowerCase()
      ).slice(0, 3).map((p) => p.id);
      setRecommendedIds(recommended);
      await submitQuiz.mutateAsync({
        answers: Object.entries(newAnswers).map(([qId, ans]) => ({
          questionId: qId,
          answer: ans
        })),
        recommendedProductIds: recommended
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
  const recommendedProducts = products.filter(
    (p) => recommendedIds.includes(p.id)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", "data-ocid": "quiz.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "text-center mb-12",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-8 h-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-3", children: "AI Fragrance Match" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl text-foreground mb-3", children: "Find Your Signature Scent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Answer 4 questions and discover the RUTBA fragrance made for you" })
        ]
      }
    ),
    !completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 bg-muted rounded-full mb-10 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "h-full bg-primary rounded-full",
          initial: { width: 0 },
          animate: { width: `${progress}%` },
          transition: { duration: 0.4 }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 30 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -30 },
          transition: { duration: 0.3 },
          "data-ocid": "quiz.question_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
              "Question ",
              step + 1,
              " of ",
              QUESTIONS.length
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl md:text-2xl text-foreground mb-8", children: current.question }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: current.options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.button,
              {
                type: "button",
                whileHover: { scale: 1.02 },
                whileTap: { scale: 0.98 },
                onClick: () => handleAnswer(current.id, opt.value),
                className: "p-5 rounded-xl border border-border bg-card text-left hover:border-primary/50 hover:bg-primary/5 transition-smooth group",
                "data-ocid": `quiz.option_${opt.value}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground group-hover:text-primary transition-smooth", children: opt.label })
              },
              opt.value
            )) })
          ]
        },
        step
      ) }),
      step > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setStep(step - 1),
          className: "mt-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth",
          "data-ocid": "quiz.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
            " Back"
          ]
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "text-center",
        "data-ocid": "quiz.results_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-8 h-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-3", children: "Your Perfect Matches" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-10", children: "Based on your profile, we recommend these signature fragrances" }),
          recommendedProducts.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6 text-left mb-10", children: recommendedProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              product,
              index: i
            },
            product.id.toString()
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Browse our full collection for your perfect scent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "mt-4 inline-block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2", children: [
              "Browse Collection ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: reset,
                className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth",
                "data-ocid": "quiz.retake_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
                  " Retake Quiz"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "quiz.shop_all_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2", children: [
              "Shop All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
            ] }) })
          ] })
        ]
      }
    )
  ] }) });
}
export {
  Quiz as default
};
