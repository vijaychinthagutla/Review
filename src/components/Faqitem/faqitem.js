import './faqitem.css'
 
 const FAQItem =({details,isActive,toggleFAQ})=>{
    const {id,question,answer}=details;
    const icon = isActive ? "-" : "+" ;
    const onClickBtn =()=>{
        toggleFAQ(id);
    };
    return(
        <div className="faq-item">
            <div className="question-conatiner">
                <h3>{question}</h3>
                <button className="btn" onClick={onClickBtn}>
                    {icon}

                </button>
            </div>
            {isActive && <p className="answer">{answer}</p>}
        </div>
    );
};
export default FAQItem;

