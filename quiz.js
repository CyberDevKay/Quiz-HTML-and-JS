const quizData = [
        {
            question: "What does CIA stand for in cybersecurity?",
            options: ["Computer Internet Access", "Confidentiality, Integrity, Availability", "Cyber Internet Alliance"],
            correct: 1
        },
        {
            question: "Which attack involves sending fraudulent emails to trick users?",
            options: ["DDoS", "Phishing", "Malware"],
            correct: 1
        },
        {
            question: "What is a firewall?",
            options: ["A cooling system", "A network security device", "An antivirus software"],
            correct: 1
        },
        {
            question: "Which encryption algorithm is widely used for secure communication?",
            options: ["MD5", "SHA-256", "Base64"],
            correct: 1
        },
        {
            question: "What does VPN stand for?",
            options: ["Virtual Private Network", "Viral Protection Network", "Virtual Protocol Node"],
            correct: 0
        },
        {
            question: "Which of these is a strong password practice?",
            options: ["Using birthdate", "Mixing uppercase, lowercase, numbers and symbols", "Using dictionary words"],
            correct: 1
        },
        {
            question: "What is ransomware?",
            options: ["FREE software", "Malware that encrypts data and demands payment", "A type of antivirus"],
            correct: 1
        },
        {
            question: "Which protocol is used for secure web browsing?",
            options: ["HTTP", "HTTPS", "FTP"],
            correct: 1
        },
        {
            question: "What is a zero-day vulnerability?",
            options: ["A patched security flaw", "An unknown security flaw", "A type of firewall"],
            correct: 1
        },
        {
            question: "What does MFA stand for?",
            options: ["Multiple Factor Authentication", "Malware File Access", "Maximum Firewall Alert"],
            correct: 0
        },
        {
            question: "Which is a social engineering technique?",
            options: ["Encryption", "Pretexting", "Hashing"],
            correct: 1
        },
        {
            question: "What is a botnet?",
            options: ["A robot on the internet", "Network of infected computers", "A security update"],
            correct: 1
        },
        {
            question: "Which type of attack floods a server with traffic?",
            options: ["SQL Injection", "DDoS Attack", "Brute Force"],
            correct: 1
        },
        {
            question: "What does SSL/TLS provide?",
            options: ["Data encryption", "Backup storage", "Malware protection"],
            correct: 0
        },
        {
            question: "What is the principle of least privilege?",
            options: ["Give all access to users", "Limit user access to minimum needed", "Block all access"],
            correct: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answers = [];

    function loadQuiz() {
        const quiz = document.getElementById('quiz');
        quiz.innerHTML = '';
        const question = quizData[currentQuestion];

        let html = `<div class="question"><h2>Q${currentQuestion + 1}: ${question.question}</h2>`;
        question.options.forEach((option, index) => {
            html += `<label><input type="radio" name="answer" value="${index}"> ${option}</label>`;
        });
        html += '</div>';
        quiz.innerHTML = html;
    }

    document.getElementById('next-btn').addEventListener('click', () => {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (!selected) {
            alert('Please select an answer');
            return;
        }

        const answer = parseInt(selected.value);
        answers.push(answer);

        if (answer === quizData[currentQuestion].correct) {
            score++;
        }

        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuiz();
        } else {
            showResults();
        }
    });

    document.getElementById('prev-btn').addEventListener('click', () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            const lastAnswer = answers.pop();
            if (lastAnswer === quizData[currentQuestion].correct) {
                score--;
            }
            loadQuiz();
        }
    });

    document.getElementById('submit-btn').addEventListener('click', () => {
        if (currentQuestion < quizData.length - 1) {
            alert('You have not completed the quiz yet. Please answer all questions before submitting.');
            return;
        }
        const selected = document.querySelector('input[name="answer"]:checked');
        if (!selected) {
            alert('Please select an answer for the last question');
            return;
        }

        const answer = parseInt(selected.value);
        answers.push(answer);

        if (answer === quizData[currentQuestion].correct) {
            score++;
        }

        showResults();
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
        currentQuestion = 0;
        score = 0;
        answers = [];
        document.getElementById('results').innerHTML = '';
        document.getElementById('submit-btn').style.display = 'inline-block';
        loadQuiz();
    });

    function showResults() {
        document.getElementById('quiz').innerHTML = '';
        document.getElementById('submit-btn').style.display = 'none';
        const percentage = (score / quizData.length) * 100;
        document.getElementById('results').innerHTML = `<h2>Your Score: ${score}/${quizData.length} (${percentage.toFixed(1)}%)</h2>`;
    }

    loadQuiz();