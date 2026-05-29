import { useReducer } from 'react'
import './App.css'
import { DigitButton } from './components/DigitButton';
import { OperationButton } from './components/OperationButton';

const ACTIONS = {
  ADD_DIGIT: 'add-digit',
  CHOOSE_OPERATION: 'choose-operation',
  CLEAR: 'clear',
  DELETE_DIGIT: 'delete-digit',
  EVALUATE: 'evaluate',
}

function reducer(state,{type, payload}){

  switch(type){
    case ACTIONS.ADD_DIGIT:
      if(state.override){
        return{
          ...state,
          currentOperand: payload.digit,
          override: false,
        }
      }
      if(payload.digit === "0" && state.currentOperand === "0"){
        return state;
      }
      if(payload.digit === "." && state.currentOperand == null){
        return {...state,currentOperand: "."};
      }
      if(payload.digit === "." && state.currentOperand.includes(".")){
        return state;
      }
      return {...state, currentOperand: `${state.currentOperand ||""}${payload.digit}`};
    case ACTIONS.CLEAR:
      return {};
    case ACTIONS.CHOOSE_OPERATION:
      if(state.currentOperand == null && state.previousOperand == null){
        return state;
      }
      if(state.currentOperand == null || state.currentOperand == ""){
        return {...state, operation: payload.operation};
      }
      if(state.previousOperand == null || state.previousOperand == ""){
        return {...state, operation: payload.operation, currentOperand: null, previousOperand:state.currentOperand};
      }
      return {...state,
        previousOperand: evaluate(state),
        operation:payload.operation,
        currentOperand:null}
    case ACTIONS.DELETE_DIGIT:
      if(state.override){
        return {
          ...state,
          override: false,
          currentOperand: null,
        };
      }
      if(state.currentOperand == null || state.currentOperand === ""){
        return state;
      }
      if(state.currentOperand.length === 1){
        return {
          ...state,currentOperand: null,
        }
      }
      return {
        ...state,
        currentOperand: state.currentOperand.slice(0,-1),
      }
    case ACTIONS.EVALUATE:
      return {...state,
        override: true,
        currentOperand: evaluate(state),
        // previousOperand: null,
        // operation:null,
      }
  }
  return state;
}

function evaluate({currentOperand,previousOperand,operation}){
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if(isNaN(prev) || isNaN(current)){
    return "";
  }
  let computation = "";
  switch(operation){
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "*":
      computation = prev * current;
      break;
    case '÷':
      computation = prev / current;
      break;
  }
  return computation.toString();
}

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us",{maximumFractionDigits:0,});

function formatOperand(operand){
  if(operand == null || operand == ""){
    return;
  }
  const [integer,decimal] = operand.split('.');
  if(decimal == null){
    return INTEGER_FORMATTER.format(integer);
  } else {
    return `${INTEGER_FORMATTER.format(integer)}.${decimal}`;
  }

}

function App() {
  const [{ currentOperand, previousOperand, operation },dispatch] = useReducer(reducer,{});
  
  // function test(){
  //   //dispatch(ACTIONS.ADD_DIGIT, 1);
  //   dispatch({type: ACTIONS.ADD_DIGIT, payload: {digit:1}});
  // }

  function handleClear(){
    dispatch({type:ACTIONS.CLEAR, payload: {digit:0}})
  }

  return (
    <>
      <div className="calculator-grid">
        <div className="output">
          <div className="previous-operand">{formatOperand(previousOperand)} {operation}</div>
          <div className="current-operand">{formatOperand(currentOperand)}</div>
        </div>
          <button className="span-two" onClick={handleClear}>AC</button>
          <button onClick={()=>{dispatch({type:ACTIONS.DELETE_DIGIT})}}>DEL</button>
          <OperationButton operation="÷" dispatch={dispatch} />
          <DigitButton digit="1" dispatch={dispatch} />
          <DigitButton digit="2" dispatch={dispatch} />
          <DigitButton digit="3" dispatch={dispatch} />
          <OperationButton operation="*" dispatch={dispatch} />
          <DigitButton digit="4" dispatch={dispatch} />
          <DigitButton digit="5" dispatch={dispatch} />
          <DigitButton digit="6" dispatch={dispatch} />
          <OperationButton operation="+" dispatch={dispatch} />
          <DigitButton digit="7" dispatch={dispatch} />
          <DigitButton digit="8" dispatch={dispatch} />
          <DigitButton digit="9" dispatch={dispatch} />
          <OperationButton operation="-" dispatch={dispatch} />
          <DigitButton digit="." dispatch={dispatch} />
          <DigitButton digit="0" dispatch={dispatch} />
          {/* <OperationButton digit="=" dispatch={dispatch} /> */}
          <button className="span-two" onClick={()=>dispatch({type:ACTIONS.EVALUATE})}>=</button>
      </div>
    </>
  )
}

export default App
export {ACTIONS};
