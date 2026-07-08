document.addEventListener('DOMContentLoaded', function() {
    var questions = [];
    var userAnswers = [];
    var currentQuestionIndex = 0;
    var score = 0;

    function loadQuestions() {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', 'xml/questions.xml', true);
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var xmlDoc = xhr.responseXML;
                var questionElements = xmlDoc.getElementsByTagName('question');
                var allQuestions = []; // 存储所有问题的数组
                for (var i = 0; i < questionElements.length; i++) {
                    var questionText = questionElements[i].getElementsByTagName('text')[0].textContent;
                    var choicesElements = questionElements[i].getElementsByTagName('choice');
                    var choices = Array.from(choicesElements).map(function(choice) {
                        return {
                            text: choice.textContent,
                            correct: choice.getAttribute('correct') === 'true'
                        };
                    });
                    allQuestions.push({
                        text: questionText,
                        choices: choices,
                        answer: choices.find(choice => choice.correct).text
                    });
                }
                // 确保至少有25个问题，否则使用所有问题
                questions = allQuestions.length >= 25 ? allQuestions.slice(0, 25) : allQuestions;
                shuffleArray(questions); // 使用Fisher-Yates算法随机打乱问题数组的顺序
                displayQuestion(); // 显示第一个问题
            }
        };
        xhr.send();
    }

    // Fisher-Yates Shuffle Algorithm to randomize the array
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]; // Swap elements
        }
    }

    function displayQuestion() {
        // =====================================================
        if (currentQuestionIndex < questions.length) {
            var question = questions[currentQuestionIndex];
            document.getElementById('question').textContent = question.text;
            var choicesList = document.getElementById('choices');
            choicesList.innerHTML = '';
            question.choices.forEach(function(choice) {
                var li = document.createElement('li');
                li.textContent = choice.text;
                li.onclick = function() {
                    userAnswers.push(choice.text);
                    checkAnswer(choice.correct);
                    currentQuestionIndex++;
                    displayQuestion();
                };
                choicesList.appendChild(li);
            });
        } else {
            document.getElementById('nextQuestion').style.display = 'none';
            document.getElementById('viewScore').style.display = 'block';
            document.getElementById('score').textContent = '得分: ' + score + '/' + questions.length;
        }
    }

    function checkAnswer(isCorrect) {
        if (isCorrect) {
            score++;
        }
    }

    document.getElementById('nextQuestion').addEventListener('click', function() {
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            alert('没有更多问题了！');
        }
    });

    document.getElementById('viewScore').addEventListener('click', function() {
        var wrongQuestionsList = document.getElementById('wrong-questions');
        wrongQuestionsList.innerHTML = ''; // 清空之前的错误题目列表
        questions.forEach((q, index) => {
            if (userAnswers[index] !== q.answer) {
                var p = document.createElement('p');
                p.innerHTML = '问题: ' + q.text + '<br>正确答案: ' + q.answer + '<br>你的答案: ' + userAnswers[index] + '<br>';
                wrongQuestionsList.appendChild(p);
            }
        });
    });

    loadQuestions();
});
