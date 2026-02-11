import { useState } from "react";
import "../App.css";
import useCalculator from "../hooks/useCalculator";

  function Calculator() {
    const [num1, setNum1] = useState<string>("");
    const [num2, setNum2] = useState<string>("");

    const { result, add, substract, multiply, divide } = useCalculator();


  // const operationClicking = (oprns: any) => {
  //   if(isNaN(Number(num1)) || isNaN(Number(num2))) {
  //       alert("Invalid Number")
  //       return;
  //   }

  //   switch (oprns) {
  //     case "+":
  //       setResult(Number(num1) + Number(num2));
  //       break;
  //     case "-":
  //       setResult(Number(num1) - Number(num2));
  //       break;
  //     case "*":
  //       setResult(Number(num1) * Number(num2));
  //       break;
  //     case "/":
  //       if (Number(num2) === 0) alert("A number can not be divided by 0");
  //       else {
  //         setResult(Number(num1) / Number(num2));
  //       }
  //       break;
  //     default:
  //       break;
  //   }
  // };

  return (
    <div className="container">
      <div className="input-fields">
        <input
          type="text"
          placeholder="Enter the First Number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter the Second Number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>
      <div className="operations">
        <button onClick={() => add(num1, num2)}>+</button>
        <button onClick={() => substract(num1, num2)}>-</button>
        <button onClick={() => multiply(num1, num2)}>*</button>
        <button onClick={() => divide(num1, num2)}>/</button>
      </div>
      <div className="result">{result}</div>
    </div>
  );
}

export default Calculator;
