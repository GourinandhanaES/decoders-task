"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Lorem Ipsum dolor sit amit Lorem Ipsum dolor sit amit?",
    answer: "Visit any of our scoop shops and enjoy your favorite flavors fresh, creamy, and straight from the churn. We’re growing fast — and there’s always a sweet spot close to you!"
  },
  {
    question: "Lorem Ipsum dolor sit amit Lorem Ipsum dolor sit amit?",
    answer: "Visit any of our scoop shops and enjoy your favorite flavors fresh, creamy, and straight from the churn. We’re growing fast — and there’s always a sweet spot close to you!"
  },
  {
    question: "Lorem Ipsum dolor sit amit Lorem Ipsum dolor sit amit?",
    answer: "Visit any of our scoop shops and enjoy your favorite flavors fresh, creamy, and straight from the churn. We’re growing fast — and there’s always a sweet spot close to you!"
  },
  {
    question: "Lorem Ipsum dolor sit amit Lorem Ipsum dolor sit amit?",
    answer: "Visit any of our scoop shops and enjoy your favorite flavors fresh, creamy, and straight from the churn. We’re growing fast — and there’s always a sweet spot close to you!"
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="p-10">
      <div className="relative inline-block">
          <p className="absolute left-1/2 top-7 text-[#BF1E24] bg-white/30 backdrop-blur-sm px-2  rounded-[8px] text-white text-[13px] text-center border border-white/40 -rotate-18">FAQs!</p>
          <h2 className="text-[57px] font-bold text-left text-[#BF1E24]">FREQUENTLY ASKED QUESTIONS</h2>
      </div>
      <div className=" max-w-7xl mx-auto mt-12">
        {faqs.map((faq, index) => (
        <div
          key={index}
          className="border border-[#BF1E24] rounded-2xl p-4 cursor-pointer bg-white shadow-sm mt-3"
          onClick={() => toggle(index)}
        >
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-800 p-3">{faq.question}</h3>
            <ChevronDown className={`w-9 h-9 rounded-md transition-transform bg-[#BF1E24] text-white duration-300 ${ openIndex === index ? "rotate-180 border border-[#BF1E24] text-black" : "" }`}/>
          </div>

          {openIndex === index && (
            <p className="mt-3 text-gray-800 p-3">{faq.answer}</p>
          )}
        </div>
      ))}
      </div>
    </div>
  );
}