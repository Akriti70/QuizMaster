class Quiz {
    constructor(questions, timeLimit, timeRemaining) {
        this.questions = questions;
        this.timeLimit = timeLimit;
        this.timeRemaining = timeRemaining;
        this.correctAnswers = 0;
        this.currentQuestionIndex = 0;
    }

    getQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    moveToNextQuestion() {
        this.currentQuestionIndex++;
    }

    shuffleQuestions() {
        this.questions.sort(() => Math.random() - 0.5);
    }

    checkAnswer(answer) {
        if (answer === this.getQuestion().answer) {
            this.correctAnswers++;
        }
    }

    hasEnded() {
        return this.currentQuestionIndex >= this.questions.length;
    }

    filterQuestionsByDifficulty(difficulty) {
        return this.questions.filter(q => q.difficulty === difficulty);
    }

    averageDifficulty() {
        if (this.questions.length === 0) return 0;
        const totalDifficulty = this.questions.reduce((sum, q) => sum + q.difficulty, 0);
        return totalDifficulty / this.questions.length;
    }
}
