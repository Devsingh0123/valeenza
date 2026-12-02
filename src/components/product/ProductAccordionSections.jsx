import React from "react";
import {
  FileText,
  Sparkles,
  BookOpen,
  RefreshCcw,
  AlertTriangle,
} from "lucide-react";
import AccordionSection from "../common/AccordionSection";

const ProductAccordionSections = ({
  description,
  benefitsParagraphs,
  howToUseSteps,
  returnExchange,
  disclaimer,
}) => {
  return (
    <div className="space-y-3">
      {/* Description – only if description exists */}
      {description && (
        <AccordionSection
          title="Description"
          icon={FileText}
          defaultOpen={true}
        >
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </AccordionSection>
      )}

      {/* Benefits – only if there are benefits paragraphs */}
      {benefitsParagraphs.length > 0 && (
        <AccordionSection title="Benefits" icon={Sparkles} defaultOpen={true}>
          {benefitsParagraphs.map((para, idx) =>
            para.includes(":") ? (
              <p key={idx} className="text-gray-700 leading-relaxed mb-2 flex">
                <span className="text-sky-500">
                  {para.split(":")[0]} :{" "}
                  <span className="text-gray-700">{para.split(":")[1]}</span>
                </span>
              </p>
            ) : (
              <ol className="space-y-3">
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 text-xs font-bold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{para}</span>
                </li>
              </ol>
            ),
          )}
        </AccordionSection>
      )}

      {/* How to Use – only if there are steps */}
      {howToUseSteps.length > 0 && (
        <AccordionSection title="How to Use ?" icon={BookOpen}>
          {howToUseSteps.map((step, idx) =>
            step.includes(":") ? (
              <p key={idx} className="text-gray-700 leading-relaxed mb-2 flex">
                <span className="text-sky-500">
                  {step.split(":")[0]} :{" "}
                  <span className="text-gray-700">{step.split(":")[1]}</span>
                </span>
              </p>
            ) : (
              <ol className="space-y-3">
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 text-xs font-bold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              </ol>
            ),
          )}
        </AccordionSection>
      )}

      {returnExchange && (
        <AccordionSection title="Return and Exchange" icon={RefreshCcw}>
          <p className="whitespace-pre-line text-gray-700 leading-relaxed">
            {returnExchange}
          </p>
        </AccordionSection>
      )}

      {disclaimer && (
        <AccordionSection title="Disclaimer" icon={AlertTriangle}>
          <p className="whitespace-pre-line text-gray-700 leading-relaxed">
            {disclaimer}
          </p>
        </AccordionSection>
      )}
    </div>
  );
};

export default ProductAccordionSections;
