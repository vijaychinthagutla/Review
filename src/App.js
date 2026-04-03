import {useState} from "react";
import FAQItem from "./components/Faqitem/faqitem";
import "./App.css";

const faqsList = [
  {
    id: 1,
    question: "What is IRC?",
    answer:
      "IRC is an Industry Ready Certification that represents your readiness for a job with the necessary skills."
  },
  {
    id: 2,
    question: "What is the medium of instruction?",
    answer:
      "The courses would be delivered in English and Telugu. The program will be available in more vernacular languages soon."
  }
];

function App() {
  const [activeId, setActiveId] = useState(null);

  const toggleFAQ = id => {
    if (activeId === id) {
      setActiveId(null);
    } else {
      setActiveId(id);
    }
  };

  return (
    <div className="container">
      <h1 className="heading">FAQs</h1>

      {faqsList.map(each => (
        <FAQItem
          key={each.id}
          details={each}
          isActive={activeId === each.id}
          toggleFAQ={toggleFAQ}
        />
      ))}
    </div>
  );
}

export default App;

