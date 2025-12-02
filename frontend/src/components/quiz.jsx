
function Quiz(){

    const questionBank = [
        {
            qeustion: "What is the capital of Kenya",
            options: ["Nairobi", "Nakuru", "Turkana", "Mombasa"],
            answer: "Nairobi",
        },

        {
            qeustion: "Which language is used for web app",
            options: ["Html", "C", "Python", "All"],
            answer: "All",
        },

        {
            qeustion: "Who is the President of Kenya",
            options: ["Matiangi", "Kalonzo", "Gachagua", "Kasongo"],
            answer: "Kasongo"
        }
    ]

    function handleSelectOption(option){

    }

    return(
        <div>
            <h1>Question 1</h1>
            <p> {questionBank[0].question} </p>

            {questionBank[0].options.map((option) =>{
             <button onClick={() => handleSelectOption(option)}>{option}</button>
            })}

            <div className="nav-buttons">
                <button>previous</button>
                <button>next</button>
            </div>
        </div>
    )

}

export default Quiz;