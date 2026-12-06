
"use client";

import { useEffect, useState } from "react";
import { database } from "../firebase";
import { ref, push, set, get } from "firebase/database";

export default function Home() {
  const [questionText, setQuestionText] = useState("");
  const [choices, setChoices] = useState({
    A: "",
    B: "",
    C: "",
    D: ""
  });
  const [answer, setAnswer] = useState("A");
  const [quizList, setQuizList] = useState([]);
  const [message, setMessage] = useState("");

  async function fetchQuiz() {
    const quizRef = ref(database, "quizQuestions");
    const result = await get(quizRef);

    if (result.exists()) {
      const savedData = result.val();

      const formattedData = Object.entries(savedData).map(
        ([id, item]) => ({
          id,
          ...item
        })
      );

      setQuizList(formattedData);
    } else {
      setQuizList([]);
    }
  }

  async function addQuestion() {
    if (
      questionText.trim() === "" ||
      Object.values(choices).some((item) => item.trim() === "")
    ) {
      setMessage("Please fill in all the fields.");
      return;
    }

    const quizRef = ref(database, "quizQuestions");
    const newEntry = push(quizRef);

    await set(newEntry, {
      question: questionText,
      options: choices,
      correctAnswer: answer
    });

    setMessage("Question saved successfully!");

    setQuestionText("");
    setChoices({ A: "", B: "", C: "", D: "" });
    setAnswer("A");

    fetchQuiz();
  }

  useEffect(() => {
    fetchQuiz();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">

        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-indigo-700">
            Quiz Builder
          </h1>
          <p className="mt-2 text-gray-600">
            Create questions and manage your quiz collection.
          </p>
        </header>

        <section className="rounded-xl bg-white p-6 shadow-md">
          <h2 className="mb-5 text-xl font-semibold text-gray-800">
            Add a New Question
          </h2>

          <label className="mb-2 block font-medium text-gray-700">
            Question
          </label>

          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Type your question here..."
            className="mb-5 w-full rounded-lg border p-3 text-gray-800 outline-indigo-500"
            rows="3"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {["A", "B", "C", "D"].map((letter) => (
              <div key={letter}>
                <label className="mb-2 block font-medium text-gray-700">
                  Option {letter}
                </label>

                <input
                  type="text"
                  value={choices[letter]}
                  onChange={(e) =>
                    setChoices({
                      ...choices,
                      [letter]: e.target.value
                    })
                  }
                  placeholder={`Enter option ${letter}`}
                  className="w-full rounded-lg border p-3 text-gray-800 outline-indigo-500"
                />
              </div>
            ))}
          </div>

          <label className="mb-2 mt-5 block font-medium text-gray-700">
            Correct Answer
          </label>

          <select
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full rounded-lg border bg-white p-3 text-gray-800"
          >
            <option value="A">Option A</option>
            <option value="B">Option B</option>
            <option value="C">Option C</option>
            <option value="D">Option D</option>
          </select>

          <button
            onClick={addQuestion}
            className="mt-6 w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700"
          >
            Save Question
          </button>

          {message && (
            <p className="mt-3 text-center text-sm text-indigo-700">
              {message}
            </p>
          )}
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Saved Questions
          </h2>

          {quizList.length === 0 ? (
            <p className="rounded-lg bg-white p-5 text-center text-gray-500">
              No questions added yet.
            </p>
          ) : (
            <div className="space-y-5">
              {quizList.map((item, index) => (
                <article
                  key={item.id}
                  className="rounded-xl border-l-4 border-indigo-500 bg-white p-5 shadow-sm"
                >
                  <h3 className="mb-4 font-semibold text-gray-800">
                    {index + 1}. {item.question}
                  </h3>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {["A", "B", "C", "D"].map((letter) => (
                      <p key={letter} className="text-gray-600">
                        <strong>{letter}.</strong>{" "}
                        {item.options[letter]}
                      </p>
                    ))}
                  </div>

                  <p className="mt-4 font-semibold text-green-700">
                    Correct Answer: {item.correctAnswer}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
