import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAssessment } from "@/context/AssessmentContext";
import AssessmentLayout from "@/components/AssessmentLayout";
import QuestionCard from "@/components/QuestionCard";
import { ChevronLeft, ChevronRight, Flag, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const AssessmentQuestions = () => {
  const [language, setLanguage] = React.useState(() => {
    return localStorage.getItem("language") || "en";
  });

  React.useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const {
    getCurrentQuestion,
    getCurrentSection,
    answers,
    setAnswers,
    nextQuestion,
    prevQuestion,
    isFirstQuestion,
    isLastQuestion,
    isLastSection,
    goToResults,
    getTotalProgress,
    setCurrentView,
  } = useAssessment();

  const navigate = useNavigate();

  const currentQuestion = getCurrentQuestion();
  const currentSection = getCurrentSection();

  if (!currentQuestion || !currentSection) {
    return (
      <AssessmentLayout>
        <div className="text-center">
          <p>Loading questions...</p>
        </div>
      </AssessmentLayout>
    );
  }

  const handleAnswer = (value: number) => {
    if (currentQuestion) {
      const newAnswers = { ...answers, [currentQuestion.id]: value };
      setAnswers(newAnswers);
    }
  };

  const isAnswered = currentQuestion && answers[currentQuestion.id] !== undefined;

  const handleNext = () => {
    if (!isAnswered) return;

    if (isLastQuestion() && isLastSection()) {
      try {
        // Prepare state and storage
        goToResults();
        localStorage.setItem("currentView", "results");

        // Navigation attempt
        navigate('/results');

        // Immediate fallback
        setTimeout(() => {
          if (window.location.pathname.includes('/assessment')) {
            window.location.href = '/results';
          }
        }, 100);
      } catch (error) {
        window.location.href = '/results';
      }
    } else {
      nextQuestion();
    }
  };

  // Safely access questionHindi and questionBengali
  const questionData = currentQuestion as { questionHindi?: string; questionBengali?: string };

  return (
    <AssessmentLayout progress={getTotalProgress()}>
      <div className="flex justify-end p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label htmlFor="language-select" className="text-sm font-medium leading-none">
              Language:
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border border-gray-300 rounded-md px-2 py-1 text-sm"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="bn">Bengali</option>
            </select>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="text-app-purple font-semibold"
          >
            {language === "hi" ? "माइंड मैप" : language === "bn" ? "মাইন্ড ম্যাপ" : currentSection.title}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-app-purple/10 px-3 py-1 rounded-full text-xs text-app-purple-dark"
          >
            {language === "hi" ? "प्रश्न" : language === "bn" ? "প্রশ্ন" : "Question"} {currentSection.questions.indexOf(currentSection.questions.find(q => q.id === currentQuestion.id) || currentSection.questions[0]) + 1} of {currentSection.questions.length}
          </motion.div>
        </div>

        <QuestionCard
          question={{
            question: currentQuestion.question,
            questionHindi: questionData.questionHindi || "",
            questionBengali: questionData.questionBengali || "",
          }}
          onAnswer={handleAnswer}
          selectedValue={answers[currentQuestion.id]}
          language={language}
        />

        <div className="flex justify-between mt-8">
          <div className="flex items-center gap-2">
            <Button
              onClick={prevQuestion}
              variant="outline"
              disabled={isFirstQuestion()}
              className="flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              {language === "hi" ? "पिछला" : language === "bn" ? "পেছনে" : "Back"}
            </Button>

            <Link to="/welcome" onClick={() => setCurrentView("welcome")}>
              <Button
                variant="ghost"
                className="flex items-center gap-1 text-gray-500"
                title="Return to home page"
              >
                <Home className="h-4 w-4" />
                <span className="sr-only md:not-sr-only">{language === "hi" ? "होम" : language === "bn" ? "হোম" : "Home"}</span>
              </Button>
            </Link>
          </div>

          <Button
            onClick={handleNext}
            disabled={!isAnswered}
            className={`flex items-center gap-1 ${isLastQuestion() && isLastSection()
              ? "bg-green-500 hover:bg-green-600"
              : "bg-app-purple hover:bg-app-purple-dark"
              } ${!isAnswered ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isLastQuestion() && isLastSection() ? (
              <>
                {language === "hi" ? "ख़त्म" : language === "bn" ? "শেষ" : "Finish"}
                <Flag className="h-4 w-4" />
              </>
            ) : (
              <>
                {language === "hi" ? "अगला" : language === "bn" ? "পরবর্তী" : "Next"}
                <ChevronRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </AssessmentLayout>
  );
};

export default AssessmentQuestions;
