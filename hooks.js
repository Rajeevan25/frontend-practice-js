import React from "react";

// ---------------------------------------------------------
// 1. useState
// ---------------------------------------------------------
function StateExample() {
  const [count, setCount] = React.useState(0); // state hook for count variable , add state to functional components
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}

// ---------------------------------------------------------
// 2. useEffect   --- replace lifecycle methods
// ---------------------------------------------------------
function EffectExample() {
  React.useEffect(() => {  // side-effect hook , runs after render
    console.log("Component mounted");
  }, []); // empty dependency array means run once on mount, not on updates

  // for updates
  React.useEffect(() => {
    console.log("Component updated");
  }); // no dependency array means run after every render 

  // cleanup example
  React.useEffect(() => {
    return () => {
      console.log("Component unmounted");
    };
  }, []); // cleanup on unmount

  // dependency array example
  const [value, setValue] = React.useState(0);
    React.useEffect(() => {
    console.log("Value changed:", value);
  }, [value]); // runs when 'value' changes


  return <p>Effect Example</p>;
}

// ---------------------------------------------------------
// 3. useContext
// ---------------------------------------------------------
const AppContext = React.createContext(); // create context object
// Provider and Consumer

function ContextExample() {
  const value = React.useContext(AppContext); // consume context value 
  return <p>Context Value: {value}</p>;
}
// example usage of ContextExample would be within a AppContext.Provider
<AppContext.Provider value={"some value"}>
  <ContextExample />
</AppContext.Provider>

// ---------------------------------------------------------
// 4. useReducer
// ---------------------------------------------------------
function ReducerExample() {
  function reducer(state, action) {  // reducer function to handle state transitions 
    switch (action.type) {
      case "increment":
        return state + 1;
      default:
        return state;
    }
  }

  const [count, dispatch] = React.useReducer(reducer, 0); // useReducer hook for state management 

  return (
    <button onClick={() => dispatch({ type: "increment" })}>     
      Reducer Count: {count}
    </button>
  );
}

// ---------------------------------------------------------
// 5. useRef  creates a mutable object that React will not re-render when changed. It is mainly used to access DOM elements or store mutable values.
// ---------------------------------------------------------
function RefExample() {
  const inputRef = React.useRef(null); // ref to access DOM element 

  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus Input</button>
    </>
  );
}

// ---------------------------------------------------------
// 6. useMemo
// ---------------------------------------------------------
function MemoExample({ num }) {
  const squared = React.useMemo(() => num * num, [num]); // memoized computation 
  return <p>Squared: {squared}</p>;
}

// ---------------------------------------------------------
// 7. useCallback
// ---------------------------------------------------------
function CallbackExample() {
  const handleClick = React.useCallback(() => {
    console.log("Button clicked");
  }, []);

  return <button onClick={handleClick}>Click</button>;
}

// ---------------------------------------------------------
// 8. useLayoutEffect
// ---------------------------------------------------------
function LayoutEffectExample() {
  React.useLayoutEffect(() => {
    console.log("Layout effect before paint");
  });
  return <p>Layout Effect Example</p>;
}

// ---------------------------------------------------------
// 9. useImperativeHandle + forwardRef
// ---------------------------------------------------------
const ImperativeChild = React.forwardRef((props, ref) => {
  const inputRef = React.useRef();

  React.useImperativeHandle(ref, () => ({
    focusInput() {
      inputRef.current.focus();
    },
  }));

  return <input ref={inputRef} />;
});

function ImperativeExample() {
  const ref = React.useRef();
  return (
    <>
      <ImperativeChild ref={ref} />
      <button onClick={() => ref.current.focusInput()}>Focus Child</button>
    </>
  );
}

// ---------------------------------------------------------
// 10. useDebugValue (mainly for custom hooks)
// ---------------------------------------------------------
function useOnlineStatus() {
  const [status, setStatus] = React.useState(true);
  React.useDebugValue(status ? "Online" : "Offline");
  return status;
}

function DebugValueExample() {
  const online = useOnlineStatus();
  return <p>Status: {online ? "Online" : "Offline"}</p>;
}

// ---------------------------------------------------------
// 11. useId
// ---------------------------------------------------------
function IdExample() {
  const id = React.useId();
  return (
    <>
      <label htmlFor={id}>Name</label>
      <input id={id} />
    </>
  );
}

// ---------------------------------------------------------
// 12. useTransition
// ---------------------------------------------------------
function TransitionExample() {
  const [input, setInput] = React.useState("");
  const [isPending, startTransition] = React.useTransition();

  const updateInput = (e) => {
    startTransition(() => setInput(e.target.value));
  };

  return (
    <>
      <input onChange={updateInput} />
      {isPending ? <p>Updating...</p> : <p>{input}</p>}
    </>
  );
}

// ---------------------------------------------------------
// 13. useDeferredValue
// ---------------------------------------------------------
function DeferredExample({ value }) {
  const deferredValue = React.useDeferredValue(value);
  return <p>Deferred: {deferredValue}</p>;
}

// ---------------------------------------------------------
// 14. Custom Hook Example
// ---------------------------------------------------------
function useWindowWidth() {
  const [width, setWidth] = React.useState(window.innerWidth);

  React.useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

function CustomHookExample() {
  const width = useWindowWidth();
  return <p>Window Width: {width}</p>;
}

// ---------------------------------------------------------
// Export all as one demo component
// ---------------------------------------------------------
export default function AllHooksDemo() {
  return (
    <AppContext.Provider value="Hello from Context!">
      <div style={{ display: "grid", gap: "20px" }}>
        <StateExample />
        <EffectExample />
        <ContextExample />
        <ReducerExample />
        <RefExample />
        <MemoExample num={5} />
        <CallbackExample />
        <LayoutEffectExample />
        <ImperativeExample />
        <DebugValueExample />
        <IdExample />
        <TransitionExample />
        <DeferredExample value="Deferred Value Example" />
        <CustomHookExample />
      </div>
    </AppContext.Provider>
  );
}
