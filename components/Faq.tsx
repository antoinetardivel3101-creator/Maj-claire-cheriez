
import React, { useState } from 'react';
import { Section } from './Section';
import { ArrowLeft, Plus, Minus, HelpCircle, Wallet, Calendar, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

// Données statiques FAQ
const faqData = [
  {
    category: "Les Séances",
    icon: Calendar,
    items: [
      {
        question: "Comment se déroule la première séance ?",
        answer: "La première séance est un peu plus longue (1h15 - 1h30). Elle commence par un temps d'échange approfondi pour comprendre votre histoire et définir précisément votre objectif. Nous faisons ensuite une découverte de la sophrologie par des exercices simples."
      },
      {
        question: "Combien de séances sont nécessaires ?",
        answer: "Cela dépend de votre objectif et de votre rythme. En moyenne, un accompagnement complet compte entre 8 et 12 séances. Cependant, vous ressentirez des bienfaits (détente, calme) dès la première séance."
      },
      {
        question: "Dois-je m'habiller d'une façon spécifique ?",
        answer: "Non, venez comme vous êtes ! La sophrologie se pratique dans votre tenue habituelle. Assurez-vous simplement d'être à l'aise (évitez peut-être les vêtements trop serrés à la taille pour bien respirer)."
      }
    ]
  },
  {
    category: "Tarifs & Paiement",
    icon: Wallet,
    items: [
      {
        question: "Est-ce remboursé par la Sécurité Sociale ?",
        answer: "La sophrologie n'est pas remboursée par la Sécurité Sociale. Cependant, de plus en plus de mutuelles prennent en charge tout ou partie des séances (forfait médecines douces). Je vous fournis une facture à chaque séance."
      },
      {
        question: "Quels sont les moyens de paiement acceptés ?",
        answer: "J'accepte les paiements par chèque, espèces ou virement bancaire (pour les forfaits)."
      }
    ]
  },
  {
    category: "La Pratique",
    icon: ShieldCheck,
    items: [
      {
        question: "Est-ce de l'hypnose ?",
        answer: "Non. Contrairement à l'hypnose, vous restez pleinement conscient(e) et acteur(rice) de votre séance. C'est une méthode pédagogique : mon but est de vous apprendre à reproduire les techniques seul(e)."
      },
      {
        question: "Peut-on faire les séances en visio ?",
        answer: "Tout à fait ! La sophrologie se prête très bien à la visio-consultation. Il vous suffit d'une connexion internet, d'une chaise confortable et d'un endroit calme où vous ne serez pas dérangé(e)."
      }
    ]
  }
];

export const Faq: React.FC<{onNavigate?: any}> = ({onNavigate}) => {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <div className="pt-24 min-h-screen relative bg-sand-50">
       {/* Back Button */}
       {onNavigate && (
        <div className="absolute top-24 left-4 md:left-8 z-20">
          <button 
            onClick={() => { onNavigate('home'); window.scrollTo(0,0); }}
            className="flex items-center gap-2 text-primary-500 hover:text-primary-700 transition-colors font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden md:inline">Retour accueil</span>
          </button>
        </div>
       )}

      <Section id="faq" bg="light">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-4">
               <HelpCircle className="w-6 h-6 text-primary-500" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-text-main mb-6">Questions Fréquentes</h1>
            <p className="text-text-light text-lg font-light max-w-2xl mx-auto">
              Tout ce que vous devez savoir avant votre première séance.
            </p>
          </div>

          <div className="space-y-12">
            {faqData.map((section, idx) => (
              <div key={idx} className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-sand-100 animate-fade-in-up" style={{animationDelay: `${idx * 100}ms`}}>
                <div className="flex items-center gap-4 mb-8 border-b border-sand-100 pb-6">
                  <div className="bg-sand-50 p-3 rounded-xl text-primary-600">
                    <section.icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-serif text-2xl text-text-main">{section.category}</h2>
                </div>

                <div className="space-y-4">
                  {section.items.map((item, itemIdx) => {
                    const uniqueId = `${idx}-${itemIdx}`;
                    const isOpen = openIndex === uniqueId;

                    return (
                      <div 
                        key={uniqueId} 
                        className={`rounded-2xl transition-all duration-300 ${isOpen ? 'bg-primary-50' : 'hover:bg-sand-50'}`}
                      >
                        <button
                          onClick={() => toggleAccordion(uniqueId)}
                          className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                        >
                          <span className={`font-medium text-lg ${isOpen ? 'text-primary-800' : 'text-text-main'}`}>
                            {item.question}
                          </span>
                          <span className={`ml-4 p-1 rounded-full transition-colors ${isOpen ? 'bg-primary-200 text-primary-700' : 'bg-sand-100 text-gray-500'}`}>
                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </span>
                        </button>
                        
                        <div 
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="px-5 pb-6 text-text-light leading-relaxed">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center bg-primary-700 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full blur-[80px] opacity-40"></div>
             <div className="relative z-10">
                <h3 className="font-serif text-3xl mb-4">Vous ne trouvez pas votre réponse ?</h3>
                <p className="text-primary-100 mb-8 max-w-lg mx-auto font-light text-lg">
                  Je suis disponible pour échanger directement avec vous par message ou téléphone.
                </p>
                <Button onClick={() => { onNavigate('contact'); window.scrollTo(0,0); }} className="bg-white text-primary-800 hover:bg-sand-100 border-none font-bold px-8 py-4">
                  Me contacter
                </Button>
             </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
