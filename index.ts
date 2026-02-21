import { LeetCode } from "leetcode-query";

const leetCode = new LeetCode();


const problems = await leetCode.problems({
    filters:{
        difficulty: "EASY",

    }
});

problems.questions.forEach((question) => {
    console.log(question.title);
})




