import React, { useState, useEffect } from "react";

function Calculator() {
  const [state, setState] = useState({
    operand1: "",
    operand2: "",
    operator: null,
    enteringSecond: false,
    historyText: "",
  });

  const addition = (a, b) => a + b;
  const subtraction = (a, b) => a - b;
  const multiply = (a, b) => a * b;
  const division = (a, b) => (b === 0 ? "Error" : a / b);
  const percentage = (a, b) => (a / b) * 100;

  const getDisplayOperator = (op) => {
    if (op === "*") return "×";
    if (op === "/") return "÷";
    return op;
  };

  const handleClick = (num) => {
    setState((prev) => {
      if (!prev.enteringSecond) {
        return { ...prev, operand1: prev.operand1 + num };
      } else {
        return { ...prev, operand2: prev.operand2 + num };
      }
    });
  };

  const handleOperator = (op) => {
    setState((prev) => {
      if (prev.operand1 === "") return prev;

      const updatedHistory = `${prev.operand1} ${getDisplayOperator(op)}`;

      // replace operator if second operand not entered
      if (prev.operator && !prev.operand2) {
        return { ...prev, operator: op, historyText: updatedHistory };
      }

      return {
        ...prev,
        operator: op,
        enteringSecond: true,
        historyText: updatedHistory,
      };
    });
  };

  const calculate = () => {
    const { operand1, operand2, operator } = state;

    if (!operand1 || !operand2 || !operator) return;

    const num1 = Number(operand1);
    const num2 = Number(operand2);

    let result;

    switch (operator) {
      case "+":
        result = addition(num1, num2);
        break;
      case "-":
        result = subtraction(num1, num2);
        break;
      case "*":
        result = multiply(num1, num2);
        break;
      case "/":
        result = division(num1, num2);
        break;
      case "%":
        result = percentage(num1, num2);
        break;
      default:
        return;
    }

    const fullHistory = `${operand1} ${getDisplayOperator(operator)} ${operand2}`;

    setState({
      operand1: result.toString(),
      operand2: "",
      operator: null,
      enteringSecond: false,
      historyText: fullHistory,
    });
  };

  const cls = () => {
    setState((prev) => {
      if (!prev.enteringSecond) {
        return { ...prev, operand1: prev.operand1.slice(0, -1) };
      } else {
        return { ...prev, operand2: prev.operand2.slice(0, -1) };
      }
    });
  };

  const clsAll = () => {
    setState({
      operand1: "",
      operand2: "",
      operator: null,
      enteringSecond: false,
      historyText: "",
    });
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      if (/^[0-9]$/.test(key)) {
        handleClick(key);
        return;
      }

      if (key === ".") {
        handleClick(".");
        return;
      }

      if (key === "+" || key === "-") {
        handleOperator(key);
        return;
      }

      if (key === "*" || key.toLowerCase() === "x") {
        handleOperator("*");
        return;
      }

      if (key === "/" || key === "÷") {
        handleOperator("/");
        return;
      }

      if (key === "%") {
        handleOperator("%");
        return;
      }

      if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
        return;
      }

      if (key === "Backspace") {
        cls();
        return;
      }

      if (key === "Delete" || key === "Escape" || key.toLowerCase() === "c") {
        clsAll();
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state]);

  const display = state.enteringSecond
    ? state.operand2 || "0"
    : state.operand1 || "0";

  const history = state.historyText;

  return (
    <div className="h-screen w-full flex justify-center items-center bg-linear-to-br from-zinc-900 to-zinc-800">
      <div className="w-90 h-135 p-6 rounded-3xl bg-white/5 backdrop-blur-xl shadow-2xl border border-white/10">
        <h1 className="text-[#caf0f8] text-3xl mb-2 font-[Fredoka] text-center">
          Calculator
        </h1>

        <div className="w-full mb-5 rounded-2xl bg-zinc-900/80 p-4 text-3xl text-white h-24">
          <div className="text-gray-400 text-sm text-right mb-2 h-4 overflow-hidden truncate">
            {history}
          </div>
          <div className="h-16 flex items-center justify-end">{display}</div>
        </div>

        <div className="grid grid-cols-4 gap-3 text-lg">
          <button
            onClick={cls}
            className="p-3 rounded-2xl bg-red-500/80 text-white hover:bg-red-500 active:scale-95 transition"
          >
            C
          </button>
          <button
            onClick={clsAll}
            className="p-3 rounded-2xl bg-red-700 text-white hover:bg-red-600 active:scale-95 transition"
          >
            Del
          </button>
          <button
            onClick={() => handleOperator("%")}
            className="p-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-500 active:scale-95 transition"
          >
            %
          </button>
          <button
            onClick={() => handleOperator("/")}
            className="p-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-500 active:scale-95 transition"
          >
            ÷
          </button>

          <button
            onClick={() => handleClick("7")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            7
          </button>
          <button
            onClick={() => handleClick("8")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            8
          </button>
          <button
            onClick={() => handleClick("9")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            9
          </button>
          <button
            onClick={() => handleOperator("*")}
            className="p-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-500 active:scale-95 transition"
          >
            ×
          </button>

          <button
            onClick={() => handleClick("4")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            4
          </button>
          <button
            onClick={() => handleClick("5")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            
            5
          </button>
          <button
            onClick={() => handleClick("6")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            6
          </button>
          <button
            onClick={() => handleOperator("-")}
            className="p-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-500 active:scale-95 transition"
          >
            −
          </button>

          <button
            onClick={() => handleClick("1")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            1
          </button>
          <button
            onClick={() => handleClick("2")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            2
          </button>
          <button
            onClick={() => handleClick("3")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            3
          </button>
          <button
            onClick={() => handleOperator("+")}
            className="p-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-500 active:scale-95 transition"
          >
            +
          </button>

          <button
            onClick={() => handleClick("0")}
            className="col-span-2 p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            0
          </button>
          <button
            onClick={() => handleClick(".")}
            className="p-3 rounded-2xl bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95 transition"
          >
            .
          </button>
          <button
            onClick={calculate}
            className="p-3 rounded-2xl bg-blue-700 text-white hover:bg-blue-500 active:scale-95 transition"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
