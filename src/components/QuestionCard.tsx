
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AnswerOption = {
  value: number;
  label: string;
  description: string;
  labelHindi: string;
  descriptionHindi: string;
  labelBengali: string;
  descriptionBengali: string;
};

type QuestionCardProps = {
  question: {
    question: string;
    questionHindi: string;
    questionBengali: string;
  };
  onAnswer: (value: number) => void;
  selectedValue?: number;
  language: string;
};

const answerOptions: AnswerOption[] = [
  { 
    value: 1, 
    label: "Not at all like me", 
    description: "This doesn't describe me", 
    labelHindi: "बिल्कुल मेरे जैसा नहीं", 
    descriptionHindi: "यह मेरा वर्णन नहीं करता है",
    labelBengali: "একেবারেই আমার মতো নয়", 
    descriptionBengali: "এটি আমাকে বর্ণনা করে না" 
  },
  { 
    value: 2, 
    label: "Not really like me", 
    description: "This rarely describes me", 
    labelHindi: "वास्तव में मेरे जैसा नहीं", 
    descriptionHindi: "यह शायद ही कभी मेरा वर्णन करता है",
    labelBengali: "আসলে আমার মতো নয়", 
    descriptionBengali: "এটি খুব কমই আমাকে বর্ণনা করে" 
  },
  { 
    value: 3, 
    label: "Somewhat like me", 
    description: "This sometimes describes me", 
    labelHindi: "कुछ हद तक मेरे जैसा", 
    descriptionHindi: "यह कभी-कभी मेरा वर्णन करता है",
    labelBengali: "কিছুটা আমার মতো", 
    descriptionBengali: "এটি মাঝে মাঝে আমাকে বর্ণনা করে" 
  },
  { 
    value: 4, 
    label: "Like me", 
    description: "This often describes me", 
    labelHindi: "मेरे जैसा", 
    descriptionHindi: "यह अक्सर मेरा वर्णन करता है",
    labelBengali: "আমার মতো", 
    descriptionBengali: "এটি প্রায়ই আমাকে বর্ণনা করে" 
  },
  { 
    value: 5, 
    label: "Very much like me", 
    description: "This describes me perfectly", 
    labelHindi: "बिल्कुल मेरे जैसा", 
    descriptionHindi: "यह मेरा पूरी तरह से वर्णन करता है",
    labelBengali: "অনেকটাই আমার মতো", 
    descriptionBengali: "এটি আমাকে পুরোপুরি বর্ণনা করে" 
  },
];

const QuestionCard = ({ question, onAnswer, selectedValue, language }: QuestionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <h3 className="text-xl md:text-2xl text-center font-medium text-gray-800 mb-8">
        {language === "hi" ? question.questionHindi : 
         language === "bn" ? question.questionBengali : 
         question.question}
      </h3>
      
      <div className="mt-8 space-y-3">
        {answerOptions.map((option) => (
          <motion.div
            key={option.value}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={() => onAnswer(option.value)}
              variant="outline"
              className={cn(
                "w-full py-6 text-left justify-start text-base border rounded-xl transition-all",
                selectedValue === option.value
                  ? "bg-app-purple text-white border-app-purple"
                  : "hover:border-app-purple/50 hover:bg-app-purple/5"
              )}
            >
              <div className="flex items-center w-full">
                <div className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full mr-3 text-sm font-bold shrink-0",
                  selectedValue === option.value 
                    ? "bg-white text-app-purple" 
                    : "bg-app-purple/10 text-app-purple"
                )}>
                  {option.value}
                </div>
                <div className="w-full">
                  <div className="font-medium">
                    {language === "hi" ? option.labelHindi : 
                     language === "bn" ? option.labelBengali : 
                     option.label}
                  </div>
                  <div className={cn(
                    "text-sm mt-1",
                    selectedValue === option.value ? "text-white/80" : "text-gray-500"
                  )}>
                    {language === "hi" ? option.descriptionHindi : 
                     language === "bn" ? option.descriptionBengali : 
                     option.description}
                  </div>
                </div>
              </div>
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default QuestionCard;
