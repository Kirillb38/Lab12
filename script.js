$(document).ready(function() {
    const questionsData = {
        beginner: [
            {
                question: "Як буде 'книга' англійською?",
                options: ["Book", "Pen", "Table", "Chair"],
                correct: 0
            },
            {
                question: "Виберіть правильний переклад: 'Я студент'",
                options: ["I am a teacher", "I am a student", "He is a student", "We are students"],
                correct: 1
            },
            {
                question: "Яка форма дієслова 'to be' для 'I'?",
                options: ["is", "am", "are", "be"],
                correct: 1
            }
        ],
        intermediate: [
            {
                question: "Виберіть правильне речення:",
                options: ["She don't like coffee", "She doesn't like coffee", "She not like coffee", "She no like coffee"],
                correct: 1
            },
            {
                question: "Яке слово є прикметником?",
                options: ["run", "beautiful", "quickly", "happiness"],
                correct: 1
            },
            {
                question: "Виберіть правильний час: 'I ________ to London last year.'",
                options: ["go", "went", "have gone", "am going"],
                correct: 1
            }
        ],
        advanced: [
            {
                question: "Виберіть правильну форму умовного речення: 'If I had known, I ________ differently.'",
                options: ["would act", "would have acted", "will act", "acted"],
                correct: 1
            },
            {
                question: "Яке речення містить інверсію?",
                options: ["Never have I seen such a beautiful sunset", "I have never seen such a beautiful sunset", "I never have seen such a beautiful sunset", "Such a beautiful sunset I have never seen"],
                correct: 0
            },
            {
                question: "Виберіть правильний ідіоматичний вираз: 'It's raining ________.'",
                options: ["cats and dogs", "dogs and cats", "fish and birds", "birds and bees"],
                correct: 0
            }
        ]
    };
    
    let currentDifficulty = 'beginner';
    let userAnswers = [];
    let currentQuestions = [];
    
    function initApp() {
        $('.difficulty-btn').on('click', function() {
            $('.difficulty-btn').removeClass('active');
            $(this).addClass('active');
            currentDifficulty = $(this).data('level');
            loadQuestions();
            updateProgressBar();
        });
        
        $('.difficulty-btn[data-level="beginner"]').addClass('active');
        loadQuestions();
        updateProgressBar();
        
        $('#user-form').on('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                calculateResults();
                $('#result-section').slideDown();
                $('html, body').animate({
                    scrollTop: $('#result-section').offset().top
                }, 500);
            }
        });
        
        $('#restart-btn').on('click', function() {
            $('#result-section').slideUp();
            userAnswers = [];
            loadQuestions();
            $('#user-form')[0].reset();
        });
    }
    
    function loadQuestions() {
        currentQuestions = questionsData[currentDifficulty];
        userAnswers = new Array(currentQuestions.length).fill(null);
        
        $('#questions-container').empty();
        
        currentQuestions.forEach((question, index) => {
            const questionHtml = `
                <div class="question" data-index="${index}">
                    <div class="question-text">${index + 1}. ${question.question}</div>
                    <div class="options">
                        ${question.options.map((option, optIndex) => `
                            <div class="option" data-question="${index}" data-option="${optIndex}">
                                ${option}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            
            $('#questions-container').append(questionHtml);
        });
        
        $('.option').on('click', function() {
            const questionIndex = $(this).data('question');
            const optionIndex = $(this).data('option');
            
            $(`.option[data-question="${questionIndex}"]`).removeClass('selected');
            
            $(this).addClass('selected');
            
            userAnswers[questionIndex] = optionIndex;
            
            updateProgressBar();
        });
    }
    
    function updateProgressBar() {
        const answeredCount = userAnswers.filter(answer => answer !== null).length;
        const totalQuestions = currentQuestions.length;
        const progressPercentage = (answeredCount / totalQuestions) * 100;
        
        $('.progress').css('width', `${progressPercentage}%`);
    }
    
    function validateForm() {
        let isValid = true;
        
        if ($('#name').val().trim() === '') {
            $('#name-error').show();
            isValid = false;
        } else {
            $('#name-error').hide();
        }
        
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '' || !emailRegex.test(email)) {
            $('#email-error').show();
            isValid = false;
        } else {
            $('#email-error').hide();
        }
        
        if ($('#language').val() === '') {
            $('#language-error').show();
            isValid = false;
        } else {
            $('#language-error').hide();
        }
        
        return isValid;
    }
    
    function calculateResults() {
        let correctCount = 0;
        
        currentQuestions.forEach((question, index) => {
            if (userAnswers[index] === question.correct) {
                correctCount++;
            }
        });
        
        const score = `${correctCount}/${currentQuestions.length}`;
        $('#score').text(score);
        
        let feedback = '';
        const percentage = (correctCount / currentQuestions.length) * 100;
        
        if (percentage >= 80) {
            feedback = 'Відмінно! Ви добре знаєте матеріал на цьому рівні.';
        } else if (percentage >= 60) {
            feedback = 'Добре, але є ще що вдосконалювати.';
        } else {
            feedback = 'Потрібно більше практики. Спробуйте ще раз!';
        }
        
        $('#feedback').text(feedback);
    }

    initApp();
});