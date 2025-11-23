describe("Quiz", function() {
    let q1 = new Question("Q1?", ["A","B"], "A", 1);
    let q2 = new Question("Q2?", ["C","D"], "D", 2);
    let quiz = new Quiz([q1, q2], 60, 60);

    it("should start with currentQuestionIndex 0 and correctAnswers 0", function() {
        expect(quiz.currentQuestionIndex).toBe(0);
        expect(quiz.correctAnswers).toBe(0);
    });

    it("getQuestion should return the current question", function() {
        expect(quiz.getQuestion()).toBe(q1);
    });

    it("moveToNextQuestion should increment currentQuestionIndex", function() {
        quiz.moveToNextQuestion();
        expect(quiz.currentQuestionIndex).toBe(1);
    });

    it("checkAnswer should increment correctAnswers if answer is correct", function() {
        quiz.checkAnswer("D");
        expect(quiz.correctAnswers).toBe(1);
    });

    it("hasEnded should return true when all questions answered", function() {
        quiz.moveToNextQuestion();
        expect(quiz.hasEnded()).toBe(true);
    });

    it("filterQuestionsByDifficulty should return correct questions", function() {
        const easy = quiz.filterQuestionsByDifficulty(1);
        expect(easy.every(q => q.difficulty === 1)).toBe(true);
    });

    it("averageDifficulty should return correct average", function() {
        const avg = quiz.averageDifficulty();
        const expected = (1 + 2) / 2;
        expect(avg).toBe(expected);
    });
});
