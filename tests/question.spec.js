describe("Question", function() {
    it("should create a question with correct properties", function() {
        let q = new Question("Test?", ["A","B"], "A", 1);
        expect(q.text).toBe("Test?");
        expect(q.choices).toEqual(["A","B"]);
        expect(q.answer).toBe("A");
        expect(q.difficulty).toBe(1);
    });

    it("should shuffle choices", function() {
        let q = new Question("Test?", ["A","B","C"], "A", 1);
        let original = q.choices.slice();
        q.shuffleChoices();
        expect(q.choices).not.toEqual(original);
    });
});
