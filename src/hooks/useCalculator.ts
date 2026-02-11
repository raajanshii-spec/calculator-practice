import { useState } from "react";
import "../App.css";

function useCalculator() {
  // const [num1, setNum1] = useState<string | number>("");
  // const [num2, setNum2] = useState<string>("");

  const [result, setResult] = useState<number | string>("");

  // const [message, setMessage] = useState("");
  
  const isValidNumber = (num1: string, num2: string): boolean => {
    if (isNaN(Number(num1)) || isNaN(Number(num2))) {
      alert("Invalid Number");
      return false;
    }
    return true;
  };

  const add = (num1: string, num2: string) => {
    if (!isValidNumber(num1, num2)) return;
    setResult(Number(num1) + Number(num2));
  };

  const substract = (num1: string, num2: string) => {
    if (!isValidNumber(num1, num2)) return;
    setResult(Number(num1) - Number(num2));
  }

  const multiply = (num1: string, num2: string) => {
    if (!isValidNumber(num1, num2)) return;
    setResult(Number(num1) * Number(num2));
  }

  const divide = (num1: string, num2: string) => {
    if (!isValidNumber(num1, num2)) return;
    if (Number(num2) === 0) {
      alert("A number can not be divided by 0");
      return;
    }
    setResult(Number(num1) / Number(num2));
  }

  return { result , add, substract, multiply, divide };
}

export default useCalculator;